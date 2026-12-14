// These transformations are shared by the maintainer's refresh tool and its fixtures.
const iso = date => date.toISOString().slice(0, 10)
const count = n => {
  if (!Number.isSafeInteger(n) || n < 0) throw new Error("GitHub 返回了无效的统计值")
  return n
}

export function calendar(html, end) {
  const year = end.slice(0, 4)
  const values = new Map()
  const pattern = /<td\b[^>]*\bdata-date="(\d{4}-\d{2}-\d{2})"[^>]*>\s*<\/td>\s*<tool-tip\b[^>]*>\s*(No|[\d,]+) contributions? on /gi
  for (const [, day, raw] of html.matchAll(pattern)) {
    if (day.startsWith(year) && day <= end) {
      values.set(day, raw === "No" ? 0 : count(Number(raw.replaceAll(",", ""))))
    }
  }
  const days = []
  for (const date = new Date(year + "-01-01T00:00:00Z"); iso(date) <= end; date.setUTCDate(date.getUTCDate() + 1)) {
    days.push(count(values.get(iso(date))))
  }
  const sum = html.match(/([\d,]+)\s+contributions?\s+in\s+\d{4}/i)
  if (!days.length || !sum || Number(sum[1].replaceAll(",", "")) !== days.reduce((a, b) => a + b, 0)) {
    throw new Error("GitHub 贡献总数和逐日明细不一致，请稍后重试或检查页面格式。")
  }
  return days
}

export function snapshot({ user, repositories, graph, asOf, releases }) {
  if (user.login !== "ntars" || user.public_repos !== repositories.length) {
    throw new Error("账号或仓库数与公开主页不符")
  }
  const profile = {
    login: user.login, name: user.name, company: user.company,
    joined: user.created_at.slice(0, 10), followers: count(user.followers),
    following: count(user.following)
  }
  const unique = new Set()
  const repos = repositories.map(repo => {
    if (repo.private || repo.owner.login !== user.login || !/^[\w.-]+$/.test(repo.name) || unique.has(repo.name)) {
      throw new Error("仓库数据不符合公开展示要求")
    }
    unique.add(repo.name)
    return {
      name: repo.name,
      language: repo.language,
      fork: repo.fork,
      archived: repo.archived,
      stars: count(repo.stargazers_count),
      forks: count(repo.forks_count),
      license: repo.license?.spdx_id || null,
      created: repo.created_at.slice(0, 10),
      pushed: repo.pushed_at
    }
  }).sort((a, b) => a.name.localeCompare(b.name, "en"))
  const versions = {}
  for (const [name, release] of Object.entries(releases)) {
    if (!release) continue
    if (!unique.has(name) || release.draft || release.prerelease || !/^v?\d+\.\d+\.\d+(-[\w.-]+)?$/.test(release.tag_name)) {
      throw new Error("请核对项目版本记录 " + name)
    }
    versions[name] = { tag: release.tag_name, date: release.published_at.slice(0, 10) }
  }
  return { asOf, profile, repos, versions, contributions: calendar(graph, asOf) }
}
