# Echo My IP for EdgeOne Functions

一个极简的 Edge Functions 示例，用于回显访问者的 IP，并在 `/json` 端点返回基础地理信息。适合用作边缘函数平台的入门与联通性验证。

## 项目结构

```
edge-functions/
  ├─ index.js   # 返回访问者 IP（text/plain）
  └─ json.js    # 返回 IP 与地理信息（application/json）
```

## 接口说明

- GET `/`
  - 功能：返回访问者的公网 IP
  - 响应类型：`text/plain; charset=utf-8`
  - 示例响应：
    ```
    203.0.113.42
    ```

- GET `/json`
  - 功能：返回访问者的公网 IP 与基础地理信息
  - 响应类型：`application/json; charset=utf-8`
  - 字段说明：
    - `ip`: 访问者 IP
    - `country`: 国家名称
    - `region`: 省/州或大区名称
    - `city`: 城市名称
    - `asn`: 自治系统号（AS Number）
  - 示例响应：

    ```json
    {
      "ip": "203.0.113.42",
      "country": "China",
      "region": "Beijing",
      "city": "Beijing",
      "asn": 4808
    }
    ```

## 运行时依赖

- 依赖边缘函数运行时在 `request.eo` 上注入访问者上下文：
  - `request.eo.clientIp`
  - `request.eo.geo.countryName`
  - `request.eo.geo.regionName`
  - `request.eo.geo.cityName`
  - `request.eo.geo.asn`
- 若运行时未提供上述字段：
  - `/` 端点可能无法正常工作（`index.js` 直接读取 `request.eo.clientIp`）
  - `/json` 端点将以空字符串/空对象兜底

## 部署与映射

- 将 `edge-functions` 下的文件部署到支持 `onRequest` 入口的 Edge Functions 平台
- 文件名与路由常见映射：
  - `index.js` → `/`
  - `json.js` → `/json`
- 不同平台的具体部署方式与路由约定可能有所差异，请按平台文档配置

## 本地/线上验证

- 使用 curl 验证：
  - 纯文本 IP：
    ```bash
    curl -s https://你的域名/ 
    ```
  - JSON：
    ```bash
    curl -s https://你的域名/json | jq .
    ```
- 使用浏览器访问对应路径亦可

## 文件概览

- `edge-functions/index.js`：回显访问者 IP（text/plain）
- `edge-functions/json.js`：返回 IP 与地理信息（application/json）

## 安全与隐私

- 仅回显基础网络与地理信息，不持久化任何数据
- 若需扩展功能（如记录日志或鉴权），请遵循所在平台的安全最佳实践

