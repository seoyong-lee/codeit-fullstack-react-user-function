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

// 토큰을 갱신하지 않는 요청: 로그인 실패(401)와 갱신 실패(401)는 다시 시도하지 않습니다
const NO_REFRESH_URLS = ["/auth/login", "/auth/token/refresh"];

// 동시에 여러 요청이 401을 받아도 갱신 요청은 한 번만 보내고 결과를 함께 기다립니다
let refreshPromise = null;

function refreshToken() {
  if (!refreshPromise) {
    refreshPromise = fetch(`${baseURL}/auth/token/refresh`, {
      method: "POST",
      credentials: "include",
      cache: "no-store",
    })
      .then((res) => res.ok)
      .catch(() => false) // 네트워크 오류도 갱신 실패로 봅니다
      .finally(() => {
        refreshPromise = null;
      });
  }
  return refreshPromise;
}

// 쿠키 인증이 필요한 요청
export async function cookieFetch(url, options = {}) {
  const request = () =>
    fetch(`${baseURL}${url}`, {
      credentials: "include", // 쿠키를 주고받습니다
      cache: "no-store", // 인증 응답은 캐시하지 않습니다
      ...options,
      headers: makeHeaders(options),
    });

  let res = await request();

  // 401이면 토큰을 갱신하고 원래 요청을 한 번만 다시 보냅니다
  if (res.status === 401 && !NO_REFRESH_URLS.includes(url)) {
    const refreshed = await refreshToken();
    if (refreshed) {
      res = await request();
    }
  }

  return parse(res);
}
