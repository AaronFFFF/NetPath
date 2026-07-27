import type { Domain, Problem } from "./catalog";

export type ExamDefinition = {
  slug: string;
  title: string;
  questions: number;
  minutes: number;
};

export type DomainResult = {
  id: string;
  title: string;
  correct: number;
  total: number;
  percent: number;
};

function stableHash(value: string) {
  let hash = 2166136261;
  for (const character of value) {
    hash ^= character.charCodeAt(0);
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0;
}

export function examDomainCounts(total: number, domains: Domain[]) {
  const targets = domains.map((domain) => ({
    id: domain.id,
    exact: (total * domain.weight) / 100,
    count: Math.floor((total * domain.weight) / 100),
  }));
  const remaining = total - targets.reduce((sum, target) => sum + target.count, 0);
  const byRemainder = [...targets].sort(
    (a, b) => b.exact - b.count - (a.exact - a.count),
  );
  for (let index = 0; index < remaining; index += 1) {
    const target = targets.find((item) => item.id === byRemainder[index].id);
    if (target) target.count += 1;
  }
  return Object.fromEntries(targets.map((target) => [target.id, target.count]));
}

export function selectExamProblems(
  exam: ExamDefinition,
  domains: Domain[],
  problems: Problem[],
) {
  const counts = examDomainCounts(exam.questions, domains);
  const selectedByDomain = domains.map((domain) => {
    const pool = problems
      .filter((problem) => problem.domain === domain.id)
      .sort(
        (a, b) =>
          stableHash(`${exam.slug}:${a.slug}`) -
          stableHash(`${exam.slug}:${b.slug}`),
      );
    const count = counts[domain.id] ?? 0;
    if (pool.length < count) {
      throw new Error(
        `${exam.title} needs ${count} ${domain.title} questions, but only ${pool.length} are available.`,
      );
    }
    return pool.slice(0, count);
  });

  const ordered: Problem[] = [];
  while (ordered.length < exam.questions) {
    for (const group of selectedByDomain) {
      const next = group.shift();
      if (next) ordered.push(next);
    }
  }
  return ordered;
}

export function scoreExam(
  examProblems: Problem[],
  answers: Record<string, number>,
  domains: Domain[],
) {
  const correct = examProblems.filter(
    (problem) => answers[problem.slug] === problem.answerIndex,
  ).length;
  const domainResults: DomainResult[] = domains.map((domain) => {
    const domainProblems = examProblems.filter(
      (problem) => problem.domain === domain.id,
    );
    const domainCorrect = domainProblems.filter(
      (problem) => answers[problem.slug] === problem.answerIndex,
    ).length;
    return {
      id: domain.id,
      title: domain.title,
      correct: domainCorrect,
      total: domainProblems.length,
      percent: domainProblems.length
        ? Math.round((domainCorrect / domainProblems.length) * 100)
        : 0,
    };
  });
  const weakProblems = examProblems
    .filter((problem) => answers[problem.slug] !== problem.answerIndex)
    .slice(0, 6);

  return {
    correct,
    percent: Math.round((correct / examProblems.length) * 100),
    domainResults,
    weakProblems,
  };
}
