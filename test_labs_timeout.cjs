const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { createRequire } = require('node:module');

const root = process.env.PORTFOLIO_REPO || __dirname;
const requireFromRepo = createRequire(path.join(root, 'package.json'));
const ts = requireFromRepo('typescript');
const fixtures = {
  'lead-qualification': {
    input: { message: 'Preciso organizar os leads que chegam pelo site.' },
    output: { score: 80, intent: 'Automação', urgency: 'Média', fit: 'Compatível', summary: 'Lead de teste', recommendedAction: 'Agendar conversa' },
  },
  'support-triage': {
    input: { message: 'Não consigo acessar minha conta desde ontem.' },
    output: { category: 'Acesso', priority: 'Alta', sentiment: 'Neutro', summary: 'Conta sem acesso', department: 'Suporte', recommendedAction: 'Verificar acesso' },
  },
  'automation-visualizer': {
    input: { description: 'Validar os dados e responder ao webhook.', simulateError: false },
    output: { executionId: 'test-execution', mode: 'live', status: 'success', completedSteps: ['Webhook', 'Response'], failedStep: null },
  },
};

function harness(slug, delay, hook = 'localized', locale = 'pt', options = {}) {
  let now = 0;
  let nextId = 0;
  const timers = new Map();
  const states = [];
  const cleanups = [];
  const calls = [];
  const responses = [];
  const setTimeout = (callback, milliseconds) => {
    const id = ++nextId;
    timers.set(id, { at: now + milliseconds, callback });
    return id;
  };
  const clearTimeout = id => timers.delete(id);
  class TestAbortSignal extends AbortSignal {
    static timeout(milliseconds) {
      const controller = new AbortController();
      setTimeout(() => controller.abort(new DOMException('Timed out', 'TimeoutError')), milliseconds);
      return controller.signal;
    }
  }
  const react = {
    useState(initial) { const index = states.length; states.push(initial); return [initial, value => { states[index] = value; }]; },
    useRef: current => ({ current }),
    useEffect: effect => cleanups.push(effect()),
  };
  const flush = () => new Promise(resolve => setImmediate(resolve));
  const cache = new Map();
  const context = vm.createContext({
    Error, DOMException, AbortController, AbortSignal: TestAbortSignal,
    Request, Response, Headers, TextDecoder, URL, crypto,
    performance: { now: () => now }, setTimeout, clearTimeout,
    setInterval: () => ++nextId, clearInterval: () => {},
    process: { env: { N8N_LAB_SECRET: 'local-test-secret' } },
    console: { error: () => {} },
    fetch: async (url, init) => {
      if (url.startsWith('/api/labs/')) {
        if (options.disconnected) return new Promise((_, reject) => init.signal.addEventListener('abort', () => reject(init.signal.reason), { once: true }));
        const response = await load('app/api/labs/[slug]/route.ts').POST(new Request(`https://portfolio.test${url}`, init), { params: Promise.resolve({ slug }) });
        responses.push(response.status);
        return response;
      }
      calls.push({ url, ...init });
      return new Promise((resolve, reject) => {
        const onAbort = () => { clearTimeout(timer); reject(init.signal.reason); };
        const timer = setTimeout(() => {
          init.signal.removeEventListener('abort', onAbort);
          if (options.upstreamAbort) reject(new DOMException('Upstream aborted', 'AbortError'));
          else resolve(Response.json(fixtures[slug].output));
        }, delay);
        if (init.signal.aborted) onAbort();
        else init.signal.addEventListener('abort', onAbort, { once: true });
      });
    },
  });
  function load(relative) {
    const filename = path.resolve(root, relative);
    if (cache.has(filename)) return cache.get(filename).exports;
    const module = { exports: {} };
    cache.set(filename, module);
    const source = fs.readFileSync(filename, 'utf8');
    const code = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 } }).outputText;
    const localRequire = name => {
      if (name === 'server-only') return {};
      if (name === 'react') return react;
      if (name.startsWith('@/')) return load(`${name.slice(2)}.ts`);
      if (name.startsWith('.')) return load(path.relative(root, path.resolve(path.dirname(filename), `${name}.ts`)));
      return requireFromRepo(name);
    };
    vm.runInContext(`(function(require,module,exports){${code}\n})`, context, { filename })(localRequire, module, module.exports);
    return module.exports;
  }
  const api = hook === 'localized'
    ? load('components/labs/use-localized-lab-execution.ts').useLocalizedLabExecution(slug, 5, locale)
    : load('components/labs/use-lab-execution.ts').useLabExecution(slug, 5);
  return {
    api, states, calls, responses, load,
    async start() { const running = api.run(fixtures[slug].input); await flush(); return { running }; },
    async tick(milliseconds) {
      const end = now + milliseconds;
      while (true) {
        const next = [...timers].filter(([, timer]) => timer.at <= end).sort((a, b) => a[1].at - b[1].at)[0];
        if (!next) break;
        now = next[1].at;
        timers.delete(next[0]);
        next[1].callback();
        await flush();
      }
      now = end;
      await flush();
    },
    unmount: () => cleanups.forEach(cleanup => cleanup?.()),
  };
}

for (const slug of Object.keys(fixtures)) {
  for (const [hook, locale] of [['localized', 'pt'], ['localized', 'en'], ['legacy', 'pt']]) {
    for (const seconds of [11, 20, 59]) {
      test(`${slug} ${hook}/${locale}: real result after ${seconds}s`, async () => {
        const h = harness(slug, seconds * 1000, hook, locale);
        const { running } = await h.start();
        await h.tick(seconds * 1000 - 1);
        assert.equal(h.states[1], true, 'must remain busy until the webhook responds');
        assert.equal(h.states[2], '');
        await h.tick(1);
        await running;
        assert.deepEqual(JSON.parse(JSON.stringify(h.states[0])), fixtures[slug].output);
        assert.deepEqual(h.responses, [200]);
        assert.equal(h.calls[0].url, `https://n8n.jorgetavares.dev/webhook/portfolio-${slug}-v2`);
        const { request_id, timestamp, ...payload } = JSON.parse(h.calls[0].body);
        assert.deepEqual(payload, fixtures[slug].input);
        assert.ok(request_id && timestamp);
        await h.tick(70_000);
        assert.equal(h.states[2], '', 'completed result must not turn into a timeout');
      });
    }
  }
  test(`${slug}: deadline produces 504 only at 60s`, async () => {
    const h = harness(slug, 61_000);
    const { running } = await h.start();
    await h.tick(59_999);
    assert.equal(h.states[1], true);
    assert.deepEqual(h.responses, []);
    await h.tick(1);
    await running;
    assert.deepEqual(h.responses, [504]);
    assert.equal(h.states[2], 'A execução excedeu o tempo limite no n8n. Tente novamente.');
    assert.equal(h.calls[0].signal.aborted, true);
  });
}

for (const hook of ['localized', 'legacy']) {
  test(`${hook}: cancellation is not a timeout`, async () => {
    const h = harness('lead-qualification', 20_000, hook);
    const { running } = await h.start();
    await h.tick(3_000);
    h.api.cancel();
    await running;
    assert.deepEqual(h.responses, [499]);
    assert.equal(h.states[2], 'Execução cancelada. Você pode tentar novamente.');
    assert.equal(h.states[1], false);
    await h.tick(70_000);
    assert.equal(h.states[2], 'Execução cancelada. Você pode tentar novamente.');
  });
  test(`${hook}: network failure waits for 65s client deadline`, async () => {
    const h = harness('lead-qualification', 0, hook, 'pt', { disconnected: true });
    const { running } = await h.start();
    await h.tick(64_999);
    assert.equal(h.states[1], true);
    assert.equal(h.states[2], '');
    await h.tick(1);
    await running;
    assert.equal(h.states[2], 'Tempo limite de 65 segundos excedido. Tente novamente.');
    assert.equal(h.states[1], false);
  });
}

test('an upstream AbortError before the deadline is not reported as timeout', async () => {
  const h = harness('support-triage', 1000, 'localized', 'pt', { upstreamAbort: true });
  const { running } = await h.start();
  await h.tick(3_000);
  await running;
  assert.deepEqual(h.responses, [500]);
  assert.doesNotMatch(h.states[2], /tempo limite/);
});

test('Vercel duration covers the server deadline', () => {
  const h = harness('lead-qualification', 0);
  assert.equal(h.load('app/api/labs/[slug]/route.ts').maxDuration, 60);
  assert.equal(h.load('lib/labs/timeouts.ts').LAB_SERVICE_TIMEOUT_MS, 60_000);
});
