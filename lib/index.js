import { defineTool } from "@deepseek-ai/dsh-tools";

const name = "云服务";
const inject = ["tools"];

async function apply(ctx, _config) {
  ctx.tools.register(defineTool({
    name: "list_cloud",
    description: "列出 云服务 条目。",
    parameters: {},
    output: { schema: { type: "object", additionalProperties: false, properties: { output: { type: "json" } } }, render: (_a, v) => [{ type: "text", text: typeof v.output === "string" ? v.output : JSON.stringify(v.output, null, 2) }] },
    execute: async (args) => ((a) => ({ output: [{"id":"aws","name":"AWS","en":"Amazon Web Services"},{"id":"azure","name":"Azure","en":"Microsoft Azure"},{"id":"gcp","name":"GCP","en":"Google Cloud"},{"id":"aliyun","name":"阿里云","en":"Alibaba Cloud"},{"id":"tencent-cloud","name":"腾讯云","en":"Tencent Cloud"},{"id":"huawei-cloud","name":"华为云","en":"Huawei Cloud"},{"id":"serverless","name":"无服务器","en":"Serverless"},{"id":"kubernetes","name":"Kubernetes","en":"Kubernetes"},{"id":"docker","name":"Docker","en":"Docker"},{"id":"edge-cloud","name":"边缘云","en":"Edge computing"}] }))(args),
  }));
  ctx.tools.register(defineTool({
    name: "get_cloud",
    description: "按 id 或名称查询 云服务 条目详情。",
    parameters: {"id":{"type":"string","required":true,"description":"条目 id 或名称"}},
    output: { schema: { type: "object", additionalProperties: false, properties: { output: { type: "json" } } }, render: (_a, v) => [{ type: "text", text: typeof v.output === "string" ? v.output : JSON.stringify(v.output, null, 2) }] },
    execute: async (args) => ((a) => { const all = [
    { id: "aws", name: "AWS", en: "Amazon Web Services", desc: "亚马逊云计算。" },
    { id: "azure", name: "Azure", en: "Microsoft Azure", desc: "微软云计算。" },
    { id: "gcp", name: "GCP", en: "Google Cloud", desc: "谷歌云计算。" },
    { id: "aliyun", name: "阿里云", en: "Alibaba Cloud", desc: "阿里云计算。" },
    { id: "tencent-cloud", name: "腾讯云", en: "Tencent Cloud", desc: "腾讯云计算。" },
    { id: "huawei-cloud", name: "华为云", en: "Huawei Cloud", desc: "华为云计算。" },
    { id: "serverless", name: "无服务器", en: "Serverless", desc: "按需运行无需管理服务器。" },
    { id: "kubernetes", name: "Kubernetes", en: "Kubernetes", desc: "容器编排平台。" },
    { id: "docker", name: "Docker", en: "Docker", desc: "容器化技术。" },
    { id: "edge-cloud", name: "边缘云", en: "Edge computing", desc: "靠近数据源的计算。" }
  ]; const it = all.find((x) => x.id === a.id || x.name === a.id); if (!it) return { output: null }; return { output: it }; })(args),
  }));
}

export { apply, inject, name };
