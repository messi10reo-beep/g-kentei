import type { JSX } from "react";
import type { ChapterId } from "./types";

export interface Diagram {
  title: string;
  caption: string;
  svg: JSX.Element;
}

/**
 * Hand-built, theme-aware SVG diagrams shown at the top of each chapter so
 * learners grasp the whole picture visually before reading the text. Colors
 * use CSS variables so they always match the active theme. Kept in this
 * standalone module (not the chapter data files) so content edits stay simple.
 */

const A = "var(--accent)";
const T = "var(--text)";
const T2 = "var(--text-2)";
const LINE = "var(--border-strong)";
const FILL = "var(--surface-2)";
const GREEN = "var(--green)";
const RED = "var(--red)";

function box(
  x: number,
  y: number,
  w: number,
  h: number,
  fill: string,
  stroke: string,
): JSX.Element {
  return (
    <rect x={x} y={y} width={w} height={h} rx="8" fill={fill} stroke={stroke} strokeWidth="1.5" />
  );
}

/* ---------------- Chapter 1: AI basics ---------------- */

const aiBooms: Diagram = {
  title: "AIの3度のブーム",
  caption:
    "ブームと「冬の時代」を繰り返してきた。第1次=探索・推論、第2次=知識、第3次=機械学習・深層学習。",
  svg: (
    <svg viewBox="0 0 400 190" role="img" aria-label="AIの3度のブームの年表">
      <line x1="20" y1="150" x2="380" y2="150" stroke={LINE} strokeWidth="2" />
      {[
        { x: 60, label: "第1次", year: "1950-60s", desc: "探索・推論" },
        { x: 190, label: "第2次", year: "1980s", desc: "知識表現" },
        { x: 320, label: "第3次", year: "2010s-", desc: "機械学習/DL" },
      ].map((b) => (
        <g key={b.label}>
          <rect x={b.x - 42} y="55" width="84" height="56" rx="8" fill={FILL} stroke={A} strokeWidth="1.5" />
          <text x={b.x} y="78" fontSize="13" fontWeight="700" fill={T} textAnchor="middle">
            {b.label}
          </text>
          <text x={b.x} y="98" fontSize="10" fill={T2} textAnchor="middle">
            {b.desc}
          </text>
          <line x1={b.x} y1="111" x2={b.x} y2="150" stroke={A} strokeWidth="1.5" />
          <circle cx={b.x} cy="150" r="4" fill={A} />
          <text x={b.x} y="170" fontSize="10" fill={T2} textAnchor="middle">
            {b.year}
          </text>
        </g>
      ))}
      <text x="125" y="135" fontSize="9.5" fill={T2} textAnchor="middle">
        ❄ 冬の時代
      </text>
      <text x="255" y="135" fontSize="9.5" fill={T2} textAnchor="middle">
        ❄ 冬の時代
      </text>
    </svg>
  ),
};

const aiLevels: Diagram = {
  title: "AIのレベル分類",
  caption: "単純な制御から、自ら特徴量を獲得する深層学習まで4段階で整理される。",
  svg: (
    <svg viewBox="0 0 400 180" role="img" aria-label="AIのレベル分類">
      {[
        { y: 18, t: "レベル1：単純な制御", d: "エアコンの温度制御など" },
        { y: 56, t: "レベル2：古典的AI", d: "対応パターンが多彩・診断" },
        { y: 94, t: "レベル3：機械学習", d: "データからルールを学習" },
        { y: 132, t: "レベル4：深層学習", d: "特徴量を自ら獲得" },
      ].map((r, i) => (
        <g key={r.t}>
          <rect
            x={20 + i * 8}
            y={r.y}
            width={340 - i * 16}
            height="30"
            rx="7"
            fill={i === 3 ? A : FILL}
            stroke={i === 3 ? A : LINE}
            strokeWidth="1.5"
          />
          <text x="200" y={r.y + 14} fontSize="11.5" fontWeight="700" fill={i === 3 ? "#fff" : T} textAnchor="middle">
            {r.t}
          </text>
          <text x="200" y={r.y + 25} fontSize="9" fill={i === 3 ? "rgba(255,255,255,0.85)" : T2} textAnchor="middle">
            {r.d}
          </text>
        </g>
      ))}
    </svg>
  ),
};

/* ---------------- Chapter 2: machine learning ---------------- */

const mlKinds: Diagram = {
  title: "機械学習の3分類",
  caption: "正解ラベルの有無と、報酬による学習かで大きく3つに分かれる。",
  svg: (
    <svg viewBox="0 0 400 160" role="img" aria-label="機械学習の3分類">
      {[
        { x: 20, t: "教師あり学習", d: "入力+正解ラベル", e: "回帰・分類" },
        { x: 145, t: "教師なし学習", d: "ラベルなし", e: "クラスタリング・次元削減" },
        { x: 270, t: "強化学習", d: "報酬で試行錯誤", e: "方策の最適化" },
      ].map((c) => (
        <g key={c.t}>
          {box(c.x, 30, 110, 100, FILL, A)}
          <text x={c.x + 55} y="55" fontSize="12" fontWeight="700" fill={T} textAnchor="middle">
            {c.t}
          </text>
          <line x1={c.x + 14} y1="66" x2={c.x + 96} y2="66" stroke={LINE} strokeWidth="1" />
          <text x={c.x + 55} y="86" fontSize="9.5" fill={T2} textAnchor="middle">
            {c.d}
          </text>
          <text x={c.x + 55} y="112" fontSize="9.5" fill={A} fontWeight="600" textAnchor="middle">
            {c.e}
          </text>
        </g>
      ))}
    </svg>
  ),
};

const confusionMatrix: Diagram = {
  title: "混同行列と評価指標",
  caption: "適合率=TP/(TP+FP)、再現率=TP/(TP+FN)。F値はこの2つの調和平均。",
  svg: (
    <svg viewBox="0 0 400 200" role="img" aria-label="混同行列">
      <text x="150" y="20" fontSize="10" fill={T2} textAnchor="middle">
        予測
      </text>
      <text x="92" y="40" fontSize="10" fill={T2} textAnchor="middle">
        陽性
      </text>
      <text x="178" y="40" fontSize="10" fill={T2} textAnchor="middle">
        陰性
      </text>
      <text x="22" y="80" fontSize="10" fill={T2} textAnchor="middle" transform="rotate(-90 22 80)">
        実際 陽性
      </text>
      <text x="22" y="135" fontSize="10" fill={T2} textAnchor="middle" transform="rotate(-90 22 135)">
        実際 陰性
      </text>
      <g>
        <rect x="50" y="48" width="84" height="56" rx="6" fill={GREEN} opacity="0.18" stroke={GREEN} strokeWidth="1.5" />
        <text x="92" y="72" fontSize="13" fontWeight="700" fill={T} textAnchor="middle">TP</text>
        <text x="92" y="90" fontSize="9" fill={T2} textAnchor="middle">真陽性</text>
        <rect x="138" y="48" width="84" height="56" rx="6" fill={RED} opacity="0.12" stroke={RED} strokeWidth="1.5" />
        <text x="180" y="72" fontSize="13" fontWeight="700" fill={T} textAnchor="middle">FN</text>
        <text x="180" y="90" fontSize="9" fill={T2} textAnchor="middle">偽陰性</text>
        <rect x="50" y="108" width="84" height="56" rx="6" fill={RED} opacity="0.12" stroke={RED} strokeWidth="1.5" />
        <text x="92" y="132" fontSize="13" fontWeight="700" fill={T} textAnchor="middle">FP</text>
        <text x="92" y="150" fontSize="9" fill={T2} textAnchor="middle">偽陽性</text>
        <rect x="138" y="108" width="84" height="56" rx="6" fill={FILL} stroke={LINE} strokeWidth="1.5" />
        <text x="180" y="132" fontSize="13" fontWeight="700" fill={T} textAnchor="middle">TN</text>
        <text x="180" y="150" fontSize="9" fill={T2} textAnchor="middle">真陰性</text>
      </g>
      <text x="250" y="70" fontSize="11" fill={T} fontWeight="600">適合率</text>
      <text x="250" y="86" fontSize="9.5" fill={T2}>= TP /(TP+FP)</text>
      <text x="250" y="120" fontSize="11" fill={T} fontWeight="600">再現率</text>
      <text x="250" y="136" fontSize="9.5" fill={T2}>= TP /(TP+FN)</text>
    </svg>
  ),
};

const overfitting: Diagram = {
  title: "過学習と汎化",
  caption: "学習を進めると訓練誤差は下がり続けるが、検証誤差はある点から増加に転じる。",
  svg: (
    <svg viewBox="0 0 400 180" role="img" aria-label="過学習の誤差曲線">
      <line x1="45" y1="20" x2="45" y2="150" stroke={LINE} strokeWidth="1.5" />
      <line x1="45" y1="150" x2="370" y2="150" stroke={LINE} strokeWidth="1.5" />
      <text x="40" y="16" fontSize="9.5" fill={T2} textAnchor="end">誤差</text>
      <text x="370" y="168" fontSize="9.5" fill={T2} textAnchor="end">学習量 →</text>
      <path d="M55 60 Q170 150 360 140" fill="none" stroke={A} strokeWidth="2.5" />
      <path d="M55 60 Q160 130 230 120 Q320 105 360 60" fill="none" stroke={RED} strokeWidth="2.5" />
      <line x1="230" y1="20" x2="230" y2="150" stroke={T2} strokeDasharray="4 4" strokeWidth="1" />
      <text x="230" y="34" fontSize="9.5" fill={T2} textAnchor="middle">最適点</text>
      <circle cx="120" cy="58" r="0" />
      <text x="300" y="135" fontSize="10" fill={A} fontWeight="600">訓練誤差</text>
      <text x="300" y="52" fontSize="10" fill={RED} fontWeight="600">検証誤差</text>
      <text x="105" y="146" fontSize="9" fill={T2} textAnchor="middle">未学習</text>
      <text x="320" y="146" fontSize="9" fill={T2} textAnchor="middle">過学習</text>
    </svg>
  ),
};

/* ---------------- Chapter 3: DL overview ---------------- */

const nnStructure: Diagram = {
  title: "ニューラルネットワークの構造",
  caption: "入力層→隠れ層→出力層。隠れ層を深く重ねたものが深層学習(ディープラーニング)。",
  svg: (
    <svg viewBox="0 0 400 190" role="img" aria-label="ニューラルネットワークの構造">
      {(() => {
        const layers = [
          { x: 60, n: 3, label: "入力層" },
          { x: 160, n: 4, label: "隠れ層" },
          { x: 260, n: 4, label: "隠れ層" },
          { x: 360, n: 2, label: "出力層" },
        ];
        const yOf = (n: number, i: number): number => 95 + (i - (n - 1) / 2) * 34;
        const nodes: JSX.Element[] = [];
        for (let li = 0; li < layers.length - 1; li += 1) {
          const a = layers[li];
          const b = layers[li + 1];
          if (a === undefined || b === undefined) continue;
          for (let i = 0; i < a.n; i += 1)
            for (let j = 0; j < b.n; j += 1)
              nodes.push(
                <line
                  key={`l${li}-${i}-${j}`}
                  x1={a.x}
                  y1={yOf(a.n, i)}
                  x2={b.x}
                  y2={yOf(b.n, j)}
                  stroke={LINE}
                  strokeWidth="0.6"
                  opacity="0.7"
                />,
              );
        }
        layers.forEach((l, li) => {
          for (let i = 0; i < l.n; i += 1)
            nodes.push(
              <circle
                key={`n${li}-${i}`}
                cx={l.x}
                cy={yOf(l.n, i)}
                r="9"
                fill={li === 0 ? FILL : li === layers.length - 1 ? A : "#fff"}
                stroke={A}
                strokeWidth="1.8"
              />,
            );
          nodes.push(
            <text key={`t${li}`} x={l.x} y="178" fontSize="10" fill={T2} textAnchor="middle">
              {l.label}
            </text>,
          );
        });
        return nodes;
      })()}
    </svg>
  ),
};

const activations: Diagram = {
  title: "代表的な活性化関数",
  caption: "ReLUは勾配消失を抑えDLの定番。シグモイドは出力を0〜1に、tanhは-1〜1に圧縮する。",
  svg: (
    <svg viewBox="0 0 400 150" role="img" aria-label="活性化関数の形状">
      {[
        { x: 20, name: "Sigmoid", path: "M10 78 C40 78 45 18 80 18" },
        { x: 145, name: "tanh", path: "M10 70 C44 70 36 22 80 22" },
        { x: 270, name: "ReLU", path: "M10 78 L45 78 L80 16" },
      ].map((g) => (
        <g key={g.name} transform={`translate(${g.x},10)`}>
          <line x1="10" y1="14" x2="10" y2="92" stroke={LINE} strokeWidth="1.2" />
          <line x1="10" y1="78" x2="92" y2="78" stroke={LINE} strokeWidth="1.2" />
          <path d={g.path} fill="none" stroke={A} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          <text x="50" y="118" fontSize="11" fontWeight="600" fill={T} textAnchor="middle">
            {g.name}
          </text>
        </g>
      ))}
    </svg>
  ),
};

/* ---------------- Chapter 4: DL tech ---------------- */

const cnnFlow: Diagram = {
  title: "CNNの処理の流れ",
  caption: "畳み込みとプーリングで特徴を抽出し、最後に全結合層で分類する。",
  svg: (
    <svg viewBox="0 0 400 150" role="img" aria-label="CNNの処理の流れ">
      {[
        { x: 12, w: 46, t: "入力画像", c: FILL },
        { x: 74, w: 52, t: "畳み込み", c: "#fff" },
        { x: 142, w: 52, t: "プーリング", c: "#fff" },
        { x: 210, w: 52, t: "畳み込み", c: "#fff" },
        { x: 278, w: 52, t: "全結合", c: "#fff" },
        { x: 346, w: 42, t: "出力", c: A },
      ].map((s, i, arr) => (
        <g key={s.t}>
          <rect x={s.x} y="52" width={s.w} height="46" rx="7" fill={s.c} stroke={s.c === A ? A : LINE} strokeWidth="1.5" />
          <text x={s.x + s.w / 2} y="79" fontSize="9.5" fontWeight="600" fill={s.c === A ? "#fff" : T} textAnchor="middle">
            {s.t}
          </text>
          {i < arr.length - 1 ? (
            <path
              d={`M${s.x + s.w + 1} 75 l8 0`}
              stroke={T2}
              strokeWidth="1.5"
              markerEnd="url(#arrow)"
            />
          ) : null}
        </g>
      ))}
      <defs>
        <marker id="arrow" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
          <path d="M0 0 L6 3 L0 6 z" fill={T2} />
        </marker>
      </defs>
      <text x="200" y="124" fontSize="9.5" fill={T2} textAnchor="middle">
        特徴抽出 → 分類
      </text>
    </svg>
  ),
};

const rnnUnfold: Diagram = {
  title: "RNNの時間展開",
  caption: "前の時刻の状態を次に渡し、系列データを順番に処理する。LSTM/GRUは長期依存に強い。",
  svg: (
    <svg viewBox="0 0 400 160" role="img" aria-label="RNNの時間展開">
      {[0, 1, 2].map((i) => {
        const x = 70 + i * 110;
        return (
          <g key={i}>
            <rect x={x - 26} y="62" width="52" height="40" rx="8" fill={FILL} stroke={A} strokeWidth="1.6" />
            <text x={x} y="86" fontSize="11" fontWeight="700" fill={T} textAnchor="middle">
              h{i + 1}
            </text>
            <line x1={x} y1="102" x2={x} y2="128" stroke={LINE} strokeWidth="1.4" />
            <text x={x} y="142" fontSize="10" fill={T2} textAnchor="middle">
              x{i + 1}
            </text>
            <line x1={x} y1="36" x2={x} y2="62" stroke={LINE} strokeWidth="1.4" />
            <text x={x} y="30" fontSize="10" fill={T2} textAnchor="middle">
              y{i + 1}
            </text>
            {i < 2 ? (
              <path d={`M${x + 27} 82 l54 0`} stroke={A} strokeWidth="1.6" markerEnd="url(#arrow2)" />
            ) : null}
          </g>
        );
      })}
      <defs>
        <marker id="arrow2" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
          <path d="M0 0 L6 3 L0 6 z" fill={A} />
        </marker>
      </defs>
    </svg>
  ),
};

/* ---------------- Chapter 5: DL applications ---------------- */

const ganDiagram: Diagram = {
  title: "GANの仕組み",
  caption: "生成器(偽物を作る)と識別器(本物か見分ける)を競わせ、本物そっくりの生成を学習する。",
  svg: (
    <svg viewBox="0 0 400 170" role="img" aria-label="GANの仕組み">
      <rect x="20" y="62" width="60" height="44" rx="8" fill={FILL} stroke={LINE} strokeWidth="1.5" />
      <text x="50" y="80" fontSize="9.5" fill={T2} textAnchor="middle">ノイズ</text>
      <text x="50" y="95" fontSize="9.5" fill={T2} textAnchor="middle">z</text>
      <rect x="110" y="55" width="80" height="58" rx="9" fill="#fff" stroke={A} strokeWidth="1.8" />
      <text x="150" y="80" fontSize="11" fontWeight="700" fill={T} textAnchor="middle">生成器</text>
      <text x="150" y="96" fontSize="8.5" fill={T2} textAnchor="middle">Generator</text>
      <rect x="232" y="55" width="80" height="58" rx="9" fill="#fff" stroke={A} strokeWidth="1.8" />
      <text x="272" y="80" fontSize="11" fontWeight="700" fill={T} textAnchor="middle">識別器</text>
      <text x="272" y="96" fontSize="8.5" fill={T2} textAnchor="middle">Discriminator</text>
      <rect x="334" y="62" width="54" height="44" rx="8" fill={FILL} stroke={LINE} strokeWidth="1.5" />
      <text x="361" y="80" fontSize="9" fill={T2} textAnchor="middle">本物?</text>
      <text x="361" y="95" fontSize="9" fill={T2} textAnchor="middle">偽物?</text>
      <defs>
        <marker id="arrow3" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
          <path d="M0 0 L6 3 L0 6 z" fill={T2} />
        </marker>
      </defs>
      <path d="M81 84 l27 0" stroke={T2} strokeWidth="1.5" markerEnd="url(#arrow3)" />
      <path d="M191 84 l39 0" stroke={T2} strokeWidth="1.5" markerEnd="url(#arrow3)" />
      <path d="M313 84 l19 0" stroke={T2} strokeWidth="1.5" markerEnd="url(#arrow3)" />
      <text x="272" y="40" fontSize="9" fill={T2} textAnchor="middle">本物データも入力</text>
      <path d="M272 44 l0 9" stroke={LINE} strokeWidth="1.2" markerEnd="url(#arrow3)" />
      <text x="200" y="150" fontSize="9.5" fill={A} fontWeight="600" textAnchor="middle">敵対的に競い合って学習(モード崩壊に注意)</text>
    </svg>
  ),
};

const seq2seq: Diagram = {
  title: "エンコーダ・デコーダとAttention",
  caption: "入力を文脈ベクトルに圧縮し出力を生成。Attentionで入力のどこに注目するかを動的に決める。",
  svg: (
    <svg viewBox="0 0 400 160" role="img" aria-label="エンコーダ・デコーダ">
      <rect x="30" y="50" width="120" height="60" rx="9" fill={FILL} stroke={A} strokeWidth="1.6" />
      <text x="90" y="76" fontSize="11.5" fontWeight="700" fill={T} textAnchor="middle">エンコーダ</text>
      <text x="90" y="94" fontSize="8.5" fill={T2} textAnchor="middle">入力を符号化</text>
      <rect x="250" y="50" width="120" height="60" rx="9" fill={FILL} stroke={A} strokeWidth="1.6" />
      <text x="310" y="76" fontSize="11.5" fontWeight="700" fill={T} textAnchor="middle">デコーダ</text>
      <text x="310" y="94" fontSize="8.5" fill={T2} textAnchor="middle">出力を生成</text>
      <circle cx="200" cy="80" r="22" fill="#fff" stroke={A} strokeWidth="1.8" />
      <text x="200" y="78" fontSize="9" fontWeight="700" fill={A} textAnchor="middle">注意</text>
      <text x="200" y="90" fontSize="7.5" fill={T2} textAnchor="middle">Attention</text>
      <defs>
        <marker id="arrow4" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
          <path d="M0 0 L6 3 L0 6 z" fill={T2} />
        </marker>
      </defs>
      <path d="M151 80 l26 0" stroke={T2} strokeWidth="1.5" markerEnd="url(#arrow4)" />
      <path d="M223 80 l25 0" stroke={T2} strokeWidth="1.5" markerEnd="url(#arrow4)" />
      <text x="90" y="132" fontSize="9.5" fill={T2} textAnchor="middle">私 は 猫 だ</text>
      <text x="310" y="132" fontSize="9.5" fill={T2} textAnchor="middle">I am a cat</text>
    </svg>
  ),
};

/* ---------------- Chapter 6: implementation ---------------- */

const crispdm: Diagram = {
  title: "CRISP-DM",
  caption: "データ分析プロジェクトの代表的な進め方。各工程を行き来しながら反復的に進める。",
  svg: (
    <svg viewBox="0 0 400 200" role="img" aria-label="CRISP-DM">
      {(() => {
        const steps = [
          "ビジネス理解",
          "データ理解",
          "データ準備",
          "モデリング",
          "評価",
          "展開",
        ];
        const cx = 200;
        const cy = 100;
        const r = 72;
        const out: JSX.Element[] = [];
        steps.forEach((s, i) => {
          const ang = (Math.PI * 2 * i) / steps.length - Math.PI / 2;
          const x = cx + r * Math.cos(ang);
          const y = cy + r * Math.sin(ang);
          out.push(
            <g key={s}>
              <circle cx={x} cy={y} r="26" fill={i === 0 ? A : FILL} stroke={A} strokeWidth="1.6" />
              <text
                x={x}
                y={y + 3}
                fontSize="8.5"
                fontWeight="600"
                fill={i === 0 ? "#fff" : T}
                textAnchor="middle"
              >
                {s}
              </text>
            </g>,
          );
        });
        return out;
      })()}
      <circle cx="200" cy="100" r="34" fill="none" stroke={LINE} strokeDasharray="4 4" strokeWidth="1.4" />
      <text x="200" y="104" fontSize="9" fill={T2} textAnchor="middle">反復</text>
    </svg>
  ),
};

const mlops: Diagram = {
  title: "MLOpsのループ",
  caption: "学習→デプロイ→監視→再学習を継続。本番ではデータdrift・精度劣化の監視が要。",
  svg: (
    <svg viewBox="0 0 400 150" role="img" aria-label="MLOpsのループ">
      {[
        { x: 20, t: "学習" },
        { x: 120, t: "デプロイ" },
        { x: 220, t: "監視" },
        { x: 320, t: "再学習" },
      ].map((s, i, arr) => (
        <g key={s.t}>
          <rect x={s.x} y="55" width="64" height="44" rx="9" fill={i === 2 ? A : FILL} stroke={A} strokeWidth="1.6" />
          <text x={s.x + 32} y="81" fontSize="11" fontWeight="700" fill={i === 2 ? "#fff" : T} textAnchor="middle">
            {s.t}
          </text>
          {i < arr.length - 1 ? (
            <path d={`M${s.x + 65} 77 l34 0`} stroke={T2} strokeWidth="1.5" markerEnd="url(#arrow5)" />
          ) : null}
        </g>
      ))}
      <defs>
        <marker id="arrow5" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
          <path d="M0 0 L6 3 L0 6 z" fill={T2} />
        </marker>
      </defs>
      <path d="M352 99 q0 30 -160 30 q-160 0 -160 -30" fill="none" stroke={LINE} strokeWidth="1.4" strokeDasharray="4 4" markerEnd="url(#arrow5)" />
      <text x="192" y="142" fontSize="9" fill={T2} textAnchor="middle">劣化を検知したら再学習へ</text>
    </svg>
  ),
};

/* ---------------- Chapter 7: law & ethics ---------------- */

const personalDataLayers: Diagram = {
  title: "個人情報の階層",
  caption: "個人情報 ⊃ 個人データ ⊃ 保有個人データ。範囲が狭まるほど事業者の義務は重くなる。",
  svg: (
    <svg viewBox="0 0 400 180" role="img" aria-label="個人情報の階層">
      <rect x="40" y="20" width="320" height="140" rx="12" fill={FILL} stroke={A} strokeWidth="1.5" />
      <text x="200" y="38" fontSize="11" fontWeight="700" fill={T} textAnchor="middle">個人情報</text>
      <rect x="80" y="48" width="240" height="100" rx="11" fill="#fff" stroke={A} strokeWidth="1.5" />
      <text x="200" y="66" fontSize="11" fontWeight="700" fill={T} textAnchor="middle">個人データ</text>
      <text x="200" y="80" fontSize="8" fill={T2} textAnchor="middle">DB等で検索できる状態</text>
      <rect x="120" y="90" width="160" height="50" rx="9" fill={A} opacity="0.16" stroke={A} strokeWidth="1.5" />
      <text x="200" y="112" fontSize="11" fontWeight="700" fill={T} textAnchor="middle">保有個人データ</text>
      <text x="200" y="126" fontSize="8" fill={T2} textAnchor="middle">開示・訂正等に応じる義務</text>
    </svg>
  ),
};

const aiActPyramid: Diagram = {
  title: "EU AI Actのリスク4分類",
  caption: "リスクの高さで規制が変わる。許容できないリスクは原則禁止される。",
  svg: (
    <svg viewBox="0 0 400 180" role="img" aria-label="EU AI Actのリスク分類">
      {[
        { y: 18, w: 110, t: "許容できないリスク", d: "原則禁止", c: RED },
        { y: 55, w: 180, t: "ハイリスク", d: "厳格な要件", c: A },
        { y: 92, w: 250, t: "限定的リスク", d: "透明性義務", c: A },
        { y: 129, w: 320, t: "最小リスク", d: "規制なし", c: LINE },
      ].map((r) => (
        <g key={r.t}>
          <rect x={200 - r.w / 2} y={r.y} width={r.w} height="32" rx="6" fill={FILL} stroke={r.c} strokeWidth="1.8" />
          <text x="200" y={r.y + 14} fontSize="10.5" fontWeight="700" fill={T} textAnchor="middle">
            {r.t}
          </text>
          <text x="200" y={r.y + 26} fontSize="8.5" fill={T2} textAnchor="middle">
            {r.d}
          </text>
        </g>
      ))}
    </svg>
  ),
};

/* ---------------- Chapter 8: math & stats ---------------- */

const normalDist: Diagram = {
  title: "正規分布(68-95-99.7の法則)",
  caption: "平均±1σに約68%、±2σに約95%、±3σに約99.7%のデータが収まる。",
  svg: (
    <svg viewBox="0 0 400 170" role="img" aria-label="正規分布">
      <line x1="30" y1="135" x2="375" y2="135" stroke={LINE} strokeWidth="1.5" />
      <path
        d="M40 135 C120 135 150 35 200 35 C250 35 280 135 360 135"
        fill={A}
        opacity="0.12"
        stroke={A}
        strokeWidth="2.5"
      />
      {[
        { x: 200, label: "μ" },
        { x: 150, label: "-1σ" },
        { x: 250, label: "+1σ" },
        { x: 110, label: "-2σ" },
        { x: 290, label: "+2σ" },
      ].map((m) => (
        <g key={m.label}>
          <line x1={m.x} y1="135" x2={m.x} y2="143" stroke={T2} strokeWidth="1.2" />
          <text x={m.x} y="156" fontSize="9" fill={T2} textAnchor="middle">
            {m.label}
          </text>
        </g>
      ))}
      <text x="200" y="100" fontSize="10" fontWeight="600" fill={T} textAnchor="middle">68%</text>
      <text x="200" y="125" fontSize="9" fill={T2} textAnchor="middle">95% (±2σ)</text>
    </svg>
  ),
};

const errorTypes: Diagram = {
  title: "第一種・第二種の過誤",
  caption: "帰無仮説が正しいのに棄却=第一種(α)、誤りなのに採択=第二種(β)。",
  svg: (
    <svg viewBox="0 0 400 170" role="img" aria-label="第一種第二種の過誤">
      <text x="135" y="24" fontSize="9.5" fill={T2} textAnchor="middle">帰無仮説は実際に…</text>
      <text x="92" y="44" fontSize="9.5" fill={T2} textAnchor="middle">正しい</text>
      <text x="178" y="44" fontSize="9.5" fill={T2} textAnchor="middle">誤り</text>
      <text x="24" y="78" fontSize="9" fill={T2} textAnchor="middle" transform="rotate(-90 24 78)">棄却する</text>
      <text x="24" y="132" fontSize="9" fill={T2} textAnchor="middle" transform="rotate(-90 24 132)">採択する</text>
      <rect x="50" y="52" width="86" height="50" rx="6" fill={RED} opacity="0.14" stroke={RED} strokeWidth="1.5" />
      <text x="93" y="74" fontSize="10" fontWeight="700" fill={T} textAnchor="middle">第一種の過誤</text>
      <text x="93" y="90" fontSize="8.5" fill={T2} textAnchor="middle">α(あわてんぼう)</text>
      <rect x="140" y="52" width="86" height="50" rx="6" fill={GREEN} opacity="0.16" stroke={GREEN} strokeWidth="1.5" />
      <text x="183" y="80" fontSize="9.5" fill={T2} textAnchor="middle">正しい判断</text>
      <rect x="50" y="106" width="86" height="50" rx="6" fill={GREEN} opacity="0.16" stroke={GREEN} strokeWidth="1.5" />
      <text x="93" y="134" fontSize="9.5" fill={T2} textAnchor="middle">正しい判断</text>
      <rect x="140" y="106" width="86" height="50" rx="6" fill={RED} opacity="0.14" stroke={RED} strokeWidth="1.5" />
      <text x="183" y="128" fontSize="10" fontWeight="700" fill={T} textAnchor="middle">第二種の過誤</text>
      <text x="183" y="144" fontSize="8.5" fill={T2} textAnchor="middle">β(ぼんやり)</text>
    </svg>
  ),
};

const DIAGRAMS: Record<ChapterId, readonly Diagram[]> = {
  "ai-basics": [aiBooms, aiLevels],
  ml: [mlKinds, confusionMatrix, overfitting],
  "dl-overview": [nnStructure, activations],
  "dl-tech": [cnnFlow, rnnUnfold],
  "dl-applications": [ganDiagram, seq2seq],
  implementation: [crispdm, mlops],
  "law-ethics": [personalDataLayers, aiActPyramid],
  "math-stats": [normalDist, errorTypes],
};

export function getChapterDiagrams(id: ChapterId): readonly Diagram[] {
  return DIAGRAMS[id];
}
