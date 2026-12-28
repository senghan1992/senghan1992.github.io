import Image from "next/image";
import Link from "next/link";
import { ArrowOutIcon, ArrowRightIcon } from "./icons";
import { PolicyLinks } from "./policy-links";
import { ThemeToggle } from "../theme-switcher";

const CHECKOUT_URL = "https://dodo.pe/undock-pro";
const DOWNLOAD_URL =
  "https://github.com/senghan1992/undock_pro/releases/latest";

const CAPABILITIES = [
  {
    code: "01",
    title: "터미널 세션 무중단 대피",
    body: "추출 직전 대화형 zsh에 SIGUSR1을 보내 창을 닫지 않고 홈 디렉터리로 즉시 대피시킵니다. 작업을 잃지 않습니다.",
  },
  {
    code: "02",
    title: "⌥⌘Q 원클릭 외출",
    body: "세션 대피, 점유 프로세스 안전 종료, 드라이브 언마운트, 화면 잠금까지 한 번의 단축키로 끝납니다.",
  },
  {
    code: "03",
    title: "잠자기 Soft-Protect",
    body: "노트북을 닫아도 언마운트 없이 세션만 보호합니다. 깨어난 뒤 드라이브가 그대로면 조용히 복원합니다.",
  },
  {
    code: "04",
    title: "실시간 점유 프로세스 레이더",
    body: "외장 드라이브를 붙잡고 있는 프로세스와 처리 방식을 실시간으로 보여줍니다. 무엇이 막고 있는지 바로 보입니다.",
  },
];

const SPECS: [string, string][] = [
  ["플랫폼", "macOS 13 (Ventura) 이상 · Apple Silicon"],
  ["형태", "메뉴바 상주 앱 · 창 없이 동작"],
  ["가격", "$9.99 USD · 일회성 평생 라이선스"],
  ["라이선스", "구매 1건당 최대 5대 기기 활성화"],
  ["결제·정산", "Dodo Payments (Merchant of Record)"],
  ["라이선스 키", "구매 확인 이메일로 자동 발송"],
  ["제공 형태", "설치용 DMG 즉시 다운로드"],
  ["지원", "senghan1992@gmail.com"],
];

const FAQ = [
  {
    q: "환불은 어떻게 하나요?",
    a: "구매일로부터 7일 이내에는 고객 포털에서 직접 환불을 요청하실 수 있습니다. 기간이 지난 뒤에도 senghan1992@gmail.com로 문의해 주시면 검토해 드립니다.",
  },
  {
    q: "라이선스는 몇 대까지 쓸 수 있나요?",
    a: "구매 1건당 최대 5대의 맥에서 활성화할 수 있습니다. 기기를 옮길 때는 설정 화면의 ‘해제’로 해당 기기의 활성화를 반납한 뒤 새 기기에서 다시 인증하시면 됩니다.",
  },
  {
    q: "구매 후 어떻게 시작하나요?",
    a: "결제 완료 메일에 DMG 다운로드 링크와 라이선스 키가 함께 옵니다. 앱을 Applications 폴더로 옮겨 실행한 뒤, 설정 → 라이선스에서 키를 붙여넣고 인증을 누르면 됩니다.",
  },
  {
    q: "외장 SSD가 아닌 내부 드라이브도 처리하나요?",
    a: "앱은 /Volumes 아래 마운트된 드라이브를 대상으로 합니다. 외장 SSD를 안전하게 분리하는 것이 핵심 목적이며, 내부 드라이브는 파괴 위험이 없어 별도 조작을 하지 않습니다.",
  },
];

export function UndockPro() {
  return (
    <div className="pb-20 pt-8">
      <nav className="flex items-center justify-between gap-4 border-b border-rule pb-5">
        <Link
          href="/#projects"
          className="inline-flex items-center gap-2 text-doc-small font-medium text-ink-2 transition-colors hover:text-stamp"
        >
          <span aria-hidden>←</span>
          포트폴리오로 돌아가기
        </Link>
        <div className="flex items-center gap-5">
          <span className="font-display text-doc-small tracking-[0.16em] text-ink-3">
            PRODUCT SHEET
          </span>
          <ThemeToggle />
        </div>
      </nav>

      <article className="mt-8 border border-rule bg-sheet">
        {/* ── Title block ── */}
        <header className="border-b border-rule px-6 py-8 md:px-10 md:py-11">
          <div className="flex flex-wrap items-start justify-between gap-x-8 gap-y-6">
            <div className="flex items-start gap-5">
              <div className="relative h-16 w-16 shrink-0 overflow-hidden border border-rule bg-sheet-2">
                <Image
                  src="/images/undock-pro/icon.png"
                  alt="Undock Pro 앱 아이콘"
                  fill
                  sizes="64px"
                  className="object-contain"
                  priority
                />
              </div>
              <div>
                <h1 className="font-display text-[clamp(1.9rem,3.6vw,2.7rem)] font-medium leading-[1.12] tracking-[-0.03em] text-ink">
                  Undock Pro
                </h1>
                <p className="mt-1.5 max-w-[46ch] text-doc-lead leading-[1.75] text-ink-2">
                  외장 SSD를 뽑을 때 터미널 세션을 잃지 않는 macOS 메뉴바 앱.
                </p>
              </div>
            </div>

            <div className="flex flex-col items-start gap-2 sm:items-end">
              <span className="label">LIFETIME · ONE-TIME</span>
              <p className="font-display text-[clamp(1.6rem,3vw,2.2rem)] font-medium leading-none tracking-[-0.02em] text-stamp">
                $9.99
              </p>
              <span className="mono text-doc-micro text-ink-3">
                USD · 부가세·결제 처리 포함
              </span>
            </div>
          </div>
        </header>

        {/* ── Two-page spread: plate | capabilities ── */}
        <div className="lg:grid lg:grid-cols-[minmax(0,1fr)_1px_minmax(0,1fr)]">
          <div className="bg-sheet-2 p-6 md:p-10">
            <figure className="flex flex-col gap-3">
              <div className="relative aspect-[16/10] overflow-hidden border border-rule bg-white dark:bg-[#141312]">
                <Image
                  src="/images/undock-pro/dashboard.png"
                  alt="Undock Pro 대시보드 — 외장 드라이브 점유 프로세스를 실시간으로 보여주는 화면"
                  fill
                  sizes="(max-width: 1024px) 92vw, 46vw"
                  className="object-contain p-3"
                  priority
                />
              </div>
              <figcaption className="figure-label flex flex-wrap items-baseline gap-x-3 gap-y-1 border-t border-rule pt-3">
                <span className="text-ink-2">PLATE 01</span>
                <span>
                  스토리지 &amp; 프로세스 — 드라이브를 붙잡고 있는 프로세스를
                  실시간으로 추적
                </span>
              </figcaption>
            </figure>

            <div className="mt-8 border-t border-rule pt-5">
              <p className="label">규격</p>
              <dl className="mt-3">
                {SPECS.map(([term, value]) => (
                  <div
                    key={term}
                    className="grid grid-cols-[92px_minmax(0,1fr)] gap-4 border-b border-rule/70 py-2.5 last:border-b-0"
                  >
                    <dt className="label pt-0.5">{term}</dt>
                    <dd className="text-doc-small leading-[1.7] text-ink-2">
                      {value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>

          <div aria-hidden className="hidden bg-rule lg:block" />

          <div className="bg-sheet p-6 md:p-10">
            <p className="text-doc-lead leading-[1.85] text-ink">
              노트북을 덮거나 외장 SSD를 뽑을 때, 열려 있는 터미널 세션이
              그대로 죽는 게 가장 큰 문제입니다. Undock Pro는 추출 직전에
              대화형 셸을 안전하게 대피시키고 복귀시킵니다.
            </p>
            <p className="mt-4 text-doc-body leading-[1.85] text-ink-2">
              다른 추출 유틸리티들은 프로세스를 강제 종료시켜 작업 컨텍스트를
              날려버립니다. 이 앱은 세션을 살려두고, IDE와 개발 서버만 필요한
              만큼 안전하게 정리합니다.
            </p>

            <div className="mt-8">
              {CAPABILITIES.map((item, index) => (
                <section
                  key={item.code}
                  className={`grid gap-x-6 gap-y-1.5 sm:grid-cols-[104px_minmax(0,1fr)] ${
                    index > 0 ? "mt-5 border-t border-rule pt-5" : ""
                  }`}
                >
                  <p className="mono pt-1 text-doc-micro text-stamp">
                    {item.code}
                  </p>
                  <div>
                    <h2 className="text-doc-title font-semibold tracking-tight text-ink">
                      {item.title}
                    </h2>
                    <p className="mt-2 text-doc-small leading-[1.85] text-ink-2">
                      {item.body}
                    </p>
                  </div>
                </section>
              ))}
            </div>
          </div>
        </div>

        {/* ── Purchase block ── */}
        <div className="border-t border-rule bg-paper px-6 py-8 md:px-10 md:py-10">
          <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-6">
            <div className="max-w-[52ch]">
              <h2 className="text-doc-head font-semibold tracking-tightest text-ink">
                $9.99로 평생 쓰기
              </h2>
              <p className="mt-3 text-doc-body leading-[1.85] text-ink-2">
                일회성 결제이며 구독이 아닙니다. 결제와 세금 처리는 Dodo
                Payments가 담당하고, 결제 완료 메일에 다운로드 링크와 라이선스
                키가 함께 도착합니다.
              </p>
              <p className="mt-3 text-doc-small leading-[1.85] text-ink-2">
                7일 무료 평가판이 먼저 적용됩니다. 기간 안에 유용성을 확인하고
                결제하시면 됩니다.
              </p>
            </div>

            <div className="flex flex-col items-start gap-3 sm:items-end">
              <a
                href={CHECKOUT_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border-b-2 border-transparent bg-ink px-6 py-3 text-doc-body font-semibold tracking-[0.02em] text-paper transition-colors hover:border-stamp"
              >
                $9.99로 구매하기
                <ArrowRightIcon className="h-4 w-4" />
              </a>
              <a
                href={DOWNLOAD_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 border-b border-rule pb-0.5 text-doc-small font-medium text-ink-2 transition-colors hover:border-stamp hover:text-stamp"
              >
                이미 구매하셨다면 다운로드
                <ArrowOutIcon className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>

        {/* ── FAQ ── */}
        <div className="border-t border-rule bg-sheet px-6 py-8 md:px-10 md:py-10">
          <p className="label">자주 묻는 질문</p>
          <div className="mt-5">
            {FAQ.map((item, index) => (
              <div
                key={item.q}
                className={`grid gap-x-6 gap-y-1.5 sm:grid-cols-[104px_minmax(0,1fr)] ${
                  index > 0 ? "mt-5 border-t border-rule pt-5" : ""
                }`}
              >
                <p className="text-doc-small font-semibold text-ink">{item.q}</p>
                <p className="text-doc-small leading-[1.85] text-ink-2">
                  {item.a}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* ── Colophon: policies + contact ── */}
        <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-5 border-t border-rule bg-sheet-2 px-6 py-6 md:px-10">
          <PolicyLinks />
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-doc-small">
            <a
              href="mailto:senghan1992@gmail.com"
              className="mono text-ink-2 transition-colors hover:text-stamp"
            >
              senghan1992@gmail.com
            </a>
            <span className="label">© 2026 변승환</span>
          </div>
        </div>
      </article>
    </div>
  );
}
