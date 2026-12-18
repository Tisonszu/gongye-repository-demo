# 共页 · 仓库协作演示

专门用于 US27—US30 的独立示例，不包含共页系统源码、真实账号、密钥或业务数据。

## 本机运行

安装 Node.js 20 或更新版本，无需 npm install：

```powershell
npm start
```

浏览器打开 http://127.0.0.1:4180 。输入 3 张票和优惠码 MAN300。

**演示基线故意有一个业务缺陷**：原价 360 元，优惠券应整单减 50 元，实际按 3 张票减了 150 元，应付显示 210 元；正确金额是 310 元。

```powershell
npm test
```

基线预期 4 项通过、1 项失败。失败是本次要修复的真实逻辑错误，不是安装失败。修复位置：`src/pricing.mjs` 的 `discount` 计算行。

## GitHub → Gitea → 共页

1. 在共页创建专用演示项目，使用负责人账号进入“代码仓库”。
2. 演示“创建新仓库”；如需演示导入，建议另建一个专用项目避免混淆。
3. 选择“导入已有仓库”，填入本 GitHub 仓库 HTTPS 地址（末尾可带 `.git`）。
4. Gitea 中打开 `src/pricing.mjs`，选中优惠券计算行，用“加入所选代码行”及“去共页提问”带入位置。
5. 提出问题：**优惠券按票数重复抵扣**；描述实际 210 元、预期 310 元。
6. 用另一个成员账号申请处理，经负责人同意后开始处理。
7. 从导入后的 **Gitea 仓库** clone 工作副本，按下列步骤修复并推送到 Gitea。不要误推回 GitHub 演示基线。

```powershell
git switch -c fix/coupon-once
git apply docs/fix-coupon.patch
npm test
git add src/pricing.mjs
git commit -m "fix: apply the order coupon only once"
git push -u origin fix/coupon-once
```

8. 在 Gitea 创建 `fix/coupon-once` → `main` 的 PR，在共页问题中关联分支及 PR。
9. 查看差异、审查并合并。确认 **PR 合并没有自动将共页问题标为已完成**。
10. 处理人在共页填写修改和验证说明、提交验收；由提出者验收通过。

## 权限演示（US28）

使用负责人、项目成员、非成员三个独立浏览器会话。共页项目成员需要先绑定各自的 Gitea 身份。GitHub 示例仓库公开，导入后的项目 Gitea 仓库应保持私有。

- 负责人能够创建/导入；普通成员不能创建/导入。
- 成员能打开共页仓库入口及 Gitea 文件，非成员访问私有仓库应被拒绝。
- 撤销项目成员关系并执行权限同步后，再验证 Gitea 网页及 Git 读取均被拒绝。
- 此仓库只提供演示素材，账号绑定、成员撤销和权限同步由共页/Gitea 部署提供。

## 文件说明

| 文件 | 用途 |
| --- | --- |
| `src/pricing.mjs` | 后端价格计算，代码选行及修复目标 |
| `server.mjs` | 原生 Node HTTP 服务、报价接口 |
| `public/` | 活动报名示例页面 |
| `tests/pricing.test.mjs` | 修复前失败、修复后通过的业务测试 |
| `docs/fix-coupon.patch` | 演示时应用的最小修复补丁 |

GitHub `main` 保持缺陷基线；修复补丁尚未应用，也没有预先创建/合并 PR，方便现场从头展示。
