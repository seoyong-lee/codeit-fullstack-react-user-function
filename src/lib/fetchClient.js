const baseURL = process.env.NEXT_PUBLIC_API_URL;

// 응답을 확인하고 바디를 꺼냅니다.
// fetch는 실패 응답에도 에러를 던지지 않으므로 res.ok를 직접 확인합니다.
async function parse(res) {
  const text = await res.text(); // 바디가 없는 응답(204, 로그아웃 등)도 있으므로 text로 읽습니다
  let data = null;
  if (text) {
    try {
      data = JSON.parse(text);
    } catch {
      data = text; // JSON이 아닌 응답
    }
  }
  if (!res.ok) {
    // 이 서버는 오류 메시지를 글자로 보내기도 합니다 (예: "이미 가입한 유저입니다.")
    const message = typeof data === "string" ? data : data?.message;
    const error = new Error(message || `API error: ${res.status}`);
    error.status = res.status;
    throw error;
  }
  return data;
}

// FormData를 보낼 때는 Content-Type을 적지 않습니다. 브라우저가 알맞은 값을 넣습니다.
function makeHeaders(options) {
  const isFormData =
    typeof FormData !== "undefined" && options.body instanceof FormData;
  return isFormData
    ? { ...options.headers }
    : { "Content-Type": "application/json", ...options.headers };
}

// 인증이 필요 없는 요청
export async function defaultFetch(url, options = {}) {
  const res = await fetch(`${baseURL}${url}`, {
    ...options,
    headers: makeHeaders(options),
  });
  return parse(res);
}

// 쿠키 인증이 필요한 요청
export async function cookieFetch(url, options = {}) {
  const res = await fetch(`${baseURL}${url}`, {
    credentials: "include", // 쿠키를 주고받습니다
    cache: "no-store", // 인증 응답은 캐시하지 않습니다
    ...options,
    headers: makeHeaders(options),
  });
  // TODO(강사 시연 #6): 401이면 토큰을 갱신하고 원래 요청을 한 번 더 보냅니다.
  // - 로그인 요청과 토큰 갱신 요청 자신은 갱신 대상에서 뺍니다.
  // - 갱신 요청: POST /auth/token/refresh (refresh-token 쿠키가 함께 갑니다)
  return parse(res);
}
