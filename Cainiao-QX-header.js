// 菜鸟去广告 Quantumult X 版配套脚本：一次改完所有头
// 请求阶段：强制 Accept-Encoding: gzip，删除 available-dictionary / x-zstd
// 响应阶段：Alt-Svc: clear
(function () {
  if (typeof $response !== "undefined" && $response && $response.headers) {
    var headers = {};
    for (var k in $response.headers) {
      if (k.toLowerCase() !== "alt-svc") headers[k] = $response.headers[k];
    }
    headers["Alt-Svc"] = "clear";
    $done({ headers: headers });
  } else {
    var reqHeaders = {};
    for (var key in $request.headers) {
      var lower = key.toLowerCase();
      if (lower !== "accept-encoding" && lower !== "available-dictionary" && lower !== "x-zstd") {
        reqHeaders[key] = $request.headers[key];
      }
    }
    reqHeaders["Accept-Encoding"] = "gzip";
    $done({ headers: reqHeaders });
  }
})();
