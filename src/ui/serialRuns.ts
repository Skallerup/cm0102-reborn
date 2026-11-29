/** Kører async-opgaver efter hinanden (en ny starter først, når den forrige er færdig – også hvis den fejlede). */
export function serialRuns(): <T>(fn: () => Promise<T>) => Promise<T> {
  let chain: Promise<unknown> = Promise.resolve();
  return (fn) => {
    const p = chain.then(fn);
    chain = p.catch(() => undefined);
    return p;
  };
}
