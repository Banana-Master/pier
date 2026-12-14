/** 아래쪽 상태바에 어떤 항목을 보여 줄지 정하는 설정 (화면과 분리해서 테스트 가능) */
export interface StatItem { key: string; label: string; bar: boolean; desc: string }

export const STAT_ITEMS: StatItem[] = [
  { key: "cpu", label: "CPU", bar: true, desc: "CPU 사용률과 코어 수" },
  { key: "mem", label: "RAM", bar: true, desc: "메모리 사용량" },
  { key: "gpu", label: "GPU", bar: true, desc: "GPU 사용률 (AMD)" },
  { key: "gputemp", label: "GPU 온도", bar: false, desc: "GPU 온도 (AMD)" },
  { key: "power", label: "전력", bar: false, desc: "GPU가 알려 주는 소비 전력 (AMD)" },
  { key: "disk", label: "디스크 /", bar: true, desc: "디스크 사용량" },
  { key: "net", label: "네트워크", bar: false, desc: "받는 속도와 보내는 속도" },
  { key: "load", label: "Load", bar: false, desc: "처리를 기다리는 작업량" },
  { key: "temp", label: "온도", bar: false, desc: "서버 온도 (가장 높은 센서)" },
  { key: "up", label: "가동", bar: false, desc: "서버가 켜져 있던 시간" },
];

/** 저장된 글을 숨길 항목 목록으로 바꾼다. 깨졌거나 모르는 항목은 버린다. */
export function parseHidden(raw: string | null): Set<string> {
  try {
    const v: unknown = JSON.parse(raw || "[]");
    return new Set(Array.isArray(v) ? v.filter((k) => STAT_ITEMS.some((i) => i.key === k)) : []);
  } catch { return new Set(); }
}

export const STATBAR_EVENT = "statbar-changed"; // 열려 있는 모든 서버의 상태바에 바로 반영하기 위한 신호

export const getHidden = () => parseHidden(localStorage.getItem("statbarHidden"));
export function setHidden(hidden: Set<string>) {
  localStorage.setItem("statbarHidden", JSON.stringify([...hidden]));
  window.dispatchEvent(new Event(STATBAR_EVENT));
}
