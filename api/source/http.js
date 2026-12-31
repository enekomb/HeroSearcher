/** An error whose code reaches the browser, which translates it. */
export class RequestError extends Error {
  constructor(status, code, details = {}) {
    super(code);
    this.status = status;
    this.code = code;
    this.details = details;
  }
}

/** Sends the errors of asynchronous routes to the error handler of Express. */
export function asyncRoute(handleRequest) {
  return (request, response, next) => handleRequest(request, response).catch(next);
}

export function rejectUnknownRoute() {
  throw new RequestError(404, "notFound");
}

function toRequestError(error) {
  if (error instanceof RequestError) return error;
  // Express gives a type to the errors of the body: it is not JSON or it is too big.
  if (error.type) return new RequestError(error.status ?? 400, "badRequest");
  return new RequestError(500, "serverError");
}

/** Express recognises error handlers by their four parameters. */
export function sendError(error, request, response, _next) {
  const requestError = toRequestError(error);
  if (requestError.status === 500) console.error(`${request.method} ${request.path}:`, error.message);
  response.status(requestError.status).json({ code: requestError.code, details: requestError.details });
}
