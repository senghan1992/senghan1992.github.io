"use client";

import { useEffect, useRef, useState } from "react";
import { FigureCaption, Sheet } from "./sheet";

interface Stage {
  step: string;
  name: string;
  bottleneck: string;
  summary: string;
  detail: string;
}

const STAGES: Stage[] = [
  {
    step: "01",
    name: "기획 · UI/UX",
    bottleneck: "요청자마다 기준이 달라 개발자에게 반복 문의하던 병목",
    summary: "사용자 흐름을 먼저 기획하고, 누구나 조건을 고를 수 있는 UI를 설계했습니다.",
    detail:
      "구두나 메신저로 오가던 모호한 요구사항을 사용자 시나리오 단위로 정리하고, 비개발자도 직관적으로 조건을 조합할 수 있는 셀프서비스 화면을 직접 설계·구현했습니다.",
  },
  {
    step: "02",
    name: "보안·권한 검증",
    bottleneck: "보안 제약이 강한 사내망에서 자동화가 막히던 문제",
    summary: "권한과 정책을 통과한 요청만 데이터에 접근하도록 분리했습니다.",
    detail:
      "사내 보안 환경에서도 자동화가 멈추지 않도록, 사용자 권한과 허용된 범위를 API 계층에서 먼저 검증한 뒤 추출 단계로 넘깁니다.",
  },
  {
    step: "03",
    name: "자동 추출·가공",
    bottleneck: "원본 추출 후 수작업 전처리로 분석까지 오래 걸리던 시간",
    summary: "추출부터 정제·검증까지 사람이 손대지 않아도 이어지게 묶었습니다.",
    detail:
      "조건에 맞는 데이터를 뽑고 형식을 맞추는 반복 작업을 표준 파이프라인으로 통합해, 분석에 바로 쓸 수 있는 상태의 결과만 다음 단계로 보냅니다.",
  },
  {
    step: "04",
    name: "AI 추론 연결",
    bottleneck: "데이터를 받아도 핵심을 해석하고 요약하는 데 걸리던 비용",
    summary: "가공된 데이터 위에 대화형 AI Agent 워크플로우를 얹었습니다.",
    detail:
      "Webhook 기반 워크플로우 오케스트레이션으로 추론 단계를 연결해, 사용자가 자연어로 질문하고 근거 데이터 기반의 요약을 바로 받아볼 수 있게 했습니다.",
  },
  {
    step: "05",
    name: "전달·자립 운영",
    bottleneck: "요청이 어디까지 진행됐는지 알 수 없던 불투명한 운영",
    summary: "결과물 전달과 실행 상태·로그 확인을 한 흐름으로 닫았습니다.",
    detail:
      "가공 결과 다운로드와 실행 이력 모니터링을 함께 제공해, 요청자는 기다림 없이 결과를 확인하고 운영자는 장애 지점을 바로 파악합니다.",
  },
];

const STEP = 1600;

export function PipelineSheet() {
  const [active, setActive] = useState(0);
  const [pinned, setPinned] = useState(false);
  const [paused, setPaused] = useState(false);
  const frame = useRef<number | null>(null);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduce.matches) return;

    const tick = () => {
      if (!pinned && !paused) setActive((i) => (i + 1) % STAGES.length);
    };
    frame.current = window.setInterval(tick, STEP);
    return () => {
      if (frame.current) window.clearInterval(frame.current);
    };
  }, [pinned, paused]);

  const stage = STAGES[active];

  const select = (index: number) => {
    if (active === index) {
      setPinned((p) => !p);
    } else {
      setActive(index);
      setPinned(true);
    }
  };

  return (
    <Sheet id="approach" className="scroll-mt-24 overflow-hidden">
      <div className="flex flex-col gap-4 border-b border-rule px-6 py-5 md:px-8 md:py-6">
        <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
          <h2 className="text-doc-head font-bold leading-[1.15] tracking-tightest text-ink">
            반복 요청을 셀프서비스로 바꾼 흐름
          </h2>
          <p className="label">LG전자 · 문제 해결 구조</p>
        </div>
        <p className="max-w-[72ch] text-doc-body leading-[1.85] text-ink-2">
          기획과 UI/UX 설계로 문제의 입구를 정리하고, 보안·데이터·AI 추론과
          운영 경험까지 한 흐름으로 연결한 방식입니다. 단계를 누르면 풀려던
          병목과 해법을 볼 수 있습니다.
        </p>
      </div>

      <div
        className="px-6 py-8 md:px-8 md:py-10"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        {/* Desktop: orthogonal single line */}
        <div className="hidden items-stretch gap-0 md:flex">
          {STAGES.map((s, i) => (
            <div key={s.step} className="contents">
              {i > 0 ? <Connector index={i - 1} /> : null}
              <StageCell
                stage={s}
                index={i}
                selected={active === i}
                onSelect={() => select(i)}
                onHover={() => setActive(i)}
              />
            </div>
          ))}
        </div>

        {/* Mobile: vertical routing */}
        <div className="flex flex-col md:hidden">
          {STAGES.map((s, i) => (
            <div key={s.step} className="flex flex-col">
              <StageCell
                stage={s}
                index={i}
                selected={active === i}
                onSelect={() => select(i)}
                onHover={() => setActive(i)}
              />
              {i < STAGES.length - 1 ? <DropConnector index={i} /> : null}
            </div>
          ))}
        </div>

        <div className="mt-8 grid gap-px overflow-hidden rounded-xl border border-rule bg-rule md:grid-cols-[minmax(0,1fr)_minmax(0,1.25fr)]">
          <div className="bg-sheet p-5 md:p-6">
            <p className="label">단계 {stage.step} · 해결하려던 병목</p>
            <p className="mt-2 text-doc-title font-bold tracking-tight text-ink">
              {stage.name}
            </p>
            <p className="mt-3 text-doc-body leading-[1.8] text-stamp">
              {stage.bottleneck}
            </p>
          </div>
          <div className="bg-sheet-2 p-5 md:p-6">
            <p className="label">접근과 변화</p>
            <p className="mt-2 text-doc-body font-medium leading-[1.8] text-ink">
              {stage.summary}
            </p>
            <p className="mt-3 text-doc-body leading-[1.8] text-ink-2">
              {stage.detail}
            </p>
          </div>
        </div>

        <FigureCaption index="참고">
          사내 보안 정책과 계정 정보는 제외하고 문제 해결 흐름만 정리했습니다.
        </FigureCaption>
      </div>
    </Sheet>
  );
}

function StageCell({
  stage,
  index,
  selected,
  onSelect,
  onHover,
}: {
  stage: Stage;
  index: number;
  selected: boolean;
  onSelect: () => void;
  onHover: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onSelect}
      onMouseEnter={onHover}
      onFocus={onHover}
      aria-pressed={selected}
      className={`relative min-w-0 flex-1 overflow-hidden rounded-xl border px-4 py-4 text-left transition-colors ${
        selected
          ? "border-stamp bg-sheet"
          : "border-rule bg-paper hover:border-ink-3"
      }`}
    >
      <span
        aria-hidden
        className="absolute inset-x-0 top-0 h-[2px] bg-stamp"
        style={{
          opacity: selected ? 1 : 0.3,
          animation: `node-live ${STEP}ms ease-in-out ${index * STEP}ms infinite`,
        }}
      />
      <span className="mono block text-doc-label tracking-[0.14em] text-ink-3">
        STEP {stage.step}
      </span>
      <span className="mt-2 block text-doc-lead font-semibold tracking-tight text-ink">
        {stage.name}
      </span>
    </button>
  );
}

function Connector({ index }: { index: number }) {
  return (
    <div className="relative flex w-[clamp(24px,3.5vw,56px)] shrink-0 items-center justify-center">
      <span className="absolute h-px w-full bg-rule" />
      <span className="absolute left-0 h-2 w-px bg-rule" />
      <span className="absolute right-0 h-2 w-px bg-rule" />
      <span
        aria-hidden
        className="relative h-[7px] w-[7px] rounded-full border border-rule-2 bg-sheet"
        style={{
          animation: `node-live ${STEP}ms ease-in-out ${(index + 1) * STEP}ms infinite`,
        }}
      />
      <span
        aria-hidden
        className="absolute h-[3px] w-[14px] rounded-full bg-stamp"
        style={{
          animation: `signal-sweep ${STEP}ms linear ${index * STEP}ms infinite`,
        }}
      />
    </div>
  );
}

function DropConnector({ index }: { index: number }) {
  return (
    <div className="relative flex h-10 w-full items-center justify-center">
      <span className="absolute h-full w-px bg-rule" />
      <span
        aria-hidden
        className="relative h-[7px] w-[7px] rounded-full border border-rule-2 bg-sheet"
        style={{
          animation: `node-live ${STEP}ms ease-in-out ${(index + 1) * STEP}ms infinite`,
        }}
      />
      <span
        aria-hidden
        className="absolute h-[14px] w-[3px] rounded-full bg-stamp"
        style={{
          animation: `signal-drop ${STEP}ms linear ${index * STEP}ms infinite`,
        }}
      />
    </div>
  );
}
