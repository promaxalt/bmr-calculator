# BMR Calculator

一个可部署到公网的人体基础代谢（BMR）计算器。

## 公式策略（科学 + 可落地）

- 默认推荐：**Mifflin-St Jeor（1990）**（成人常用、验证广）
- 可选新公式：**Pavlidou（2023）**（更新研究方程）
- 有体脂率时可选：**Cunningham（1980）**（基于去脂体重）

### 具体公式

1. Mifflin-St Jeor（1990）
- 男：`BMR = 10*体重(kg) + 6.25*身高(cm) - 5*年龄 + 5`
- 女：`BMR = 10*体重(kg) + 6.25*身高(cm) - 5*年龄 - 161`

2. Pavlidou（2023）
- 男：`BMR = 9.65*体重(kg) + 573*身高(m) - 5.08*年龄 + 260`
- 女：`BMR = 7.38*体重(kg) + 607*身高(m) - 2.31*年龄 + 43`

3. Cunningham（1980）
- `FFM = 体重 * (1 - 体脂率)`
- `BMR = 500 + 22*FFM`

说明：间接测热法是金标准；公式为估算，建议结合体重趋势和临床评估迭代。

## 输入项

- 性别
- 年龄（18-100）
- 身高（cm）
- 体重（kg）
- 体脂率（可选，仅 Cunningham 必填）

## 本地预览

直接双击 `index.html`，或用任意静态服务器打开。

## 部署到公网（推荐）

### 方案 A：Vercel

1. 把此目录推送到 GitHub 仓库。
2. 在 Vercel 导入该仓库。
3. Framework 选择 `Other`（静态站点）。
4. Build Command 留空，Output Directory 留空或 `/`。
5. Deploy 后会得到公网 URL。

### 方案 B：Cloudflare Pages

1. 把此目录推送到 GitHub 仓库。
2. 在 Cloudflare Pages 连接仓库。
3. Build command 留空。
4. Build output directory 设为 `/`。
5. 部署后获得公网 URL。

## 参考文献

- Mifflin MD, St Jeor ST, et al. (1990). A new predictive equation for resting energy expenditure in healthy individuals.
- Cunningham JJ. (1980). A reanalysis of the factors influencing basal metabolic rate in normal adults.
- Frankenfield D, Roth-Yousey L, Compher C. (2005). Systematic review: Mifflin-St Jeor showed best overall performance in non-obese and obese groups.
- Pavlidou E, et al. (2023). New equations for resting energy expenditure estimation in adults.
