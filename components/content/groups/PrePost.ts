// PrePost.ts
export type SidebarExtraAction =
  | { type: "openUrl"; url: string; target?: "_self" | "_blank" }
  | { type: "openRoute"; route: string }
  | { type: "openModal"; modalId: string };

export type SidebarExtraItem = {
  id: string;
  text: string;
  icon: "cog" | "quiz" | "chat" | "robot" | "video";
  action: SidebarExtraAction;
};

export type ModalKey = "gemini-1" | "gemini-2" | "gemini-3" | "gemini-4";

export type ModalSpec =
  | { id: string; kind: "gemini"; key: ModalKey }
  | { id: string; kind: "iframe"; title: string; iframeUrl: string };

export type CurriculumMeta = {
  units: Array<{
    id: string;
    title: string;
    lessons: Array<{
      id: string; // لازم يطابق lessonKey في LessonData
      title: string;
    }>;
  }>;
  beforeLearningItems: SidebarExtraItem[];
  afterLearningItems: SidebarExtraItem[];
  modals: ModalSpec[];
};

// =========================
// Group 1
// =========================
const GROUP_1: CurriculumMeta = {
  units: [
    {
      id: "unit-1",
      title: "تاريخ",
      lessons: [
      { id: "lesson_one", title: " الدولة الأموية وأبرز خلفائها" },
      { id: "lesson_two", title: "امتداد الدولة الأموية " },
      { id: "lesson_three", title: " نهاية الدولة الأموية" },
      ],
    },
        {
      id: "unit-2",
      title: "جغرافيا",
      lessons: [
      { id: "lesson_four", title: " الأقاليم الجغرافية" },
      { id: "lesson_five", title: " الخريطة الطبوغرافية" },
      ],
    },
  ],

  beforeLearningItems: [
    {
      id: "pre-quiz",
      text: "الاختبار القبلي",
      icon: "quiz",
      action: {
        type: "openUrl",
        url: "https://forms.gle/EBJD1Wtr1ws9YouPA",
        target: "_blank",
      },
    },
    {
      id: "chat-room",
      text: "غرفة المحادثة",
      icon: "chat",
      action: { type: "openRoute", route: "/chat" },
    },
/*
    {
      id: "ai-assistant",
      text: "1الاستقصاء بالذكاء الاصطناعي",
      icon: "robot",
      action: { type: "openModal", modalId: "4modal" },
    },
    {
      id: "ai-assistant2",
      text: "2الاستقصاء بالذكاء الاصطناعي",
      icon: "robot",
      action: { type: "openRoute", route: "/coco" },
    },
*/
  ],

  afterLearningItems: [
    {
      id: "post-quiz",
      text: "الاختبار البعدي",
      icon: "quiz",
      action: {
        type: "openUrl",
        url: "https://forms.gle/Ewsim8F6PiSKZpiU6",
        target: "_blank",
      },
    },
  ],

  modals: [
    { id: "1modal", kind: "gemini", key: "gemini-1" },
    { id: "2modal", kind: "gemini", key: "gemini-2" },
    { id: "3modal", kind: "gemini", key: "gemini-3" },
    { id: "4modal", kind: "gemini", key: "gemini-4" },
    {
      id: "yt-lesson",
      kind: "iframe",
      title: "فيديو تعليمي",
      iframeUrl:
        "https://www.youtube.com/embed/bzmOttlQCP8?si=lDEMmZGz8OrEumvN",
    },
  ],
};

// ✅ Placeholders آمنة (نسخ مستقلة)
const GROUP_2: CurriculumMeta = structuredClone(GROUP_1);
const GROUP_3: CurriculumMeta = structuredClone(GROUP_1);
const GROUP_4: CurriculumMeta = structuredClone(GROUP_1);

export function getCurriculumMeta(
  groupId: string | number | undefined
): CurriculumMeta {
  const gid = String(groupId ?? "").trim();
  switch (gid) {
    case "2":
      return GROUP_2;
    case "3":
      return GROUP_3;
    case "4":
      return GROUP_4;
    default:
      return GROUP_1;
  }
}
