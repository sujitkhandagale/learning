export async function register() {
  if (process.env.NEXT_RUNTIME === "nodejs") console.log(JSON.stringify({ event: "study.start" }));
}
export async function onRequestError(error, request, context) {
  console.error(JSON.stringify({
    event: "study.request_error",
    name: error.name,
    digest: error.digest ?? null,
    method: request.method,
    route: context.routePath,
    routeType: context.routeType
  }));
}
