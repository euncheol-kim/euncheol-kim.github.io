// 카테고리 계층은 src/posts 폴더 구조를 따른다 : src/posts/{상위 카테고리}/{하위 카테고리}/{포스트}
// 상위·하위 카테고리는 모두 표시 이름의 A~Z 순으로 노출된다. 이 파일은 표시 이름과 고정 노출 여부만 정의한다.
// 여기에 없는 상위 카테고리 폴더는 폴더명으로 표시 이름을 만든다.
export const CATEGORY_GROUP_NAMES: Record<string, string> = {
  project: 'Project',
  error_handling: 'Error Handling',
  ai: 'AI',
  client: 'Client',
  server: 'Server',
  database: 'Database',
  deploy: 'Deploy',
  cs: 'CS',
  architecture: 'Architecture',
  engineering_thinking: 'Engineering Mindset',
  domain_knowledge: 'Domain Knowledge',
  design_pattern: 'Design Pattern',
  programming_language: 'Programming Language',
  skill_sheet: 'Skill Sheet',
  tool: 'Tool',
  etc: 'Etc',
};

// 포스트가 없어도 항상 노출할 상위 카테고리
export const PINNED_CATEGORY_GROUPS: string[] = [
  'project', 'error_handling', 'ai', 'client', 'server', 'database', 'deploy',
  'cs', 'architecture', 'engineering_thinking', 'domain_knowledge', 'design_pattern', 'programming_language', 'skill_sheet',
];

// 하위 카테고리 표시 이름. 폴더명으로 만든 이름(dir_name -> Dir Name)이 어색할 때만 지정한다.
export const CATEGORY_PUBLIC_NAMES: Record<string, string> = {
  ddd: 'DDD',
  design_pattern: 'design pattern',
  fast_api: 'Fast API',
  github: 'GitHub',
  hirecore: 'HireCore',
  programming_concept: 'Programming Language',
  skill_sheet: 'skill sheet',
  vscode: 'VS Code',
};
