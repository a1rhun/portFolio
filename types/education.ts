export type EducationItem = {
  school: string;
  major: string;
  /** 예: "2021.03 – 2027.02" */
  period: string;
  /** 예: "졸업 예정", "재학 중", "졸업" */
  status?: string;
  gpa?: { score: number; max: number };
  /** 이수 학점 */
  credits?: number;
};
