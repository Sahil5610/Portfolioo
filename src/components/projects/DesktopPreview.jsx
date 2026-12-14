import foodImage from "../../assets/images/food.jpg";
import React from "react";

function Review() {
  return (
    <>
      <rect width="800" height="440" fill="#f6f6fc" />
      <rect width="180" height="440" fill="#211e3c" />
      <text x="21" y="53" fontSize="26" fontWeight="bold" fill="white">
        ✦ Resumate
      </text>
      <rect x="13" y="86" width="154" height="42" rx="9" fill="#6453cf" />
      {["Overview", "My résumés", "Job matches", "Interview prep"].map(
        (v, i) => (
          <text key={v} x="28" y={113 + i * 54} fill="#fff">
            {v}
          </text>
        ),
      )}
      <text x="212" y="58" fontSize="32" fontWeight="bold">
        Resume  review
      </text>
      <text x="212" y="90" fill="#706b89">
        Python Developer · Application insights
      </text>
      <rect x="212" y="118" width="552" height="152" rx="18" fill="white" />
      <circle
        cx="296"
        cy="194"
        r="52"
        stroke="#efedff"
        strokeWidth="13"
        fill="none"
      />
      <circle
        cx="296"
        cy="194"
        r="52"
        stroke="#7562ec"
        strokeWidth="13"
        strokeLinecap="round"
        strokeDasharray="277 330"
        fill="none"
        transform="rotate(-90 296 194)"
      />
      <text x="296" y="204" textAnchor="middle" fontWeight="bold" fontSize="30">
        85%
      </text>
      <text x="391" y="177" fontSize="24" fontWeight="bold">
        Skills matched
      </text>
      {["Python", "SQL", "FastAPI"].map((s, i) => (
        <g key={s} transform={"translate(" + (390 + i * 112) + " 198)"}>
          <rect width="100" height="34" rx="17" fill="#ece9ff" />
          <text x="50" y="23" textAnchor="middle" fill="#5342be">
            {s}
          </text>
        </g>
      ))}
      <rect x="212" y="290" width="552" height="120" rx="18" fill="white" />
      <text x="239" y="334" fontWeight="bold" fontSize="23">
        Interview prep
      </text>
      <text x="239" y="375" fill="#625c7a">
        How would you test a REST endpoint?
      </text>
      <text x="706" y="373" fill="#6651c9" fontSize="28">
        →
      </text>
    </>
  );
}

function Streamlit({ food }) {
  const fields = food
    ? ["Cuisine", "Indian", "Preference", "Spicy", "Find dishes"]
    : ["Contract", "Monthly", "Tenure", "12 months", "Predict"];
  return (
    <>
      <rect width="800" height="440" fill={food ? "#fff" : "#0e1117"} />
      <rect width="200" height="440" fill={food ? "#f0f2f6" : "#262730"} />
      <path d="M24 30L35 37L44 23L54 37L65 30L57 49H32Z" fill="#ff4b4b" />
      <text x="75" y="47" fontWeight="bold">
        Streamlit
      </text>
      <text x="753" y="32">
        ⋮
      </text>
      {fields.map((v, i) => (
        <g
          transform={"translate(20 " + [104, 143, 209, 248, 334][i] + ")"}
          key={v}
        >
          {(i % 2 === 1 || i === 4) && (
            <rect
              y="-28"
              width="160"
              height="43"
              rx="8"
              fill={i === 4 ? "#ff4b4b" : food ? "white" : "#0e1117"}
            />
          )}
          <text
            x={i % 2 === 1 || i === 4 ? 12 : 0}
            fill={i === 4 ? "white" : undefined}
          >
            {v}
          </text>
          {i % 2 === 1 && <text x="133">⌄</text>}
        </g>
      ))}
      <text x="231" y="78" fontSize="34" fontWeight="bold">
        {food ? "FoodieAI" : "Customer churn"}
      </text>
      {food ? (
        <>
          <rect
            x="231"
            y="103"
            width="530"
            height="48"
            rx="10"
            fill="#f0f2f6"
          />
          <text x="249" y="134">
            Fresh and spicy
          </text>
          <text x="231" y="199" fontWeight="bold" fontSize="23">
            Recommended for you
          </text>
          <image
            href={foodImage}
            x="231"
            y="220"
            width="530"
            height="190"
            preserveAspectRatio="xMidYMid slice"
          />
        </>
      ) : (
        <>
          <text x="231" y="126" fill="#b1bbca">
            Churn probability
          </text>
          <text x="231" y="181" fontSize="47">
            23%
          </text>
          <text x="231" y="236" fontSize="22" fontWeight="bold">
            Churn risk by segment
          </text>
          {[270, 332, 394].map((y) => (
            <path key={y} d={"M231 " + y + "H759"} stroke="#353d4c" />
          ))}
          {[36, 76, 47, 118, 92, 56, 40, 81, 53, 27].map((v, i) => (
            <rect
              key={i}
              x={241 + i * 52}
              width="36"
              rx="3"
              height={v}
              y={394 - v}
              fill="#54cde5"
            />
          ))}
        </>
      )}
    </>
  );
}

export default function DesktopPreview({ id }) {
  const dark = id === "churn";
  return (
    <svg
      className="desktop-preview"
      aria-hidden="true"
      viewBox="0 0 800 484"
      fontFamily="Arial,sans-serif"
      letterSpacing="0"
      fontSize="19"
      fill={dark ? "#fafafa" : "#28273a"}
    >
      <rect width="800" height="44" fill={dark ? "#333642" : "#e3e4eb"} />
      {["#ff655e", "#ffbd42", "#35c65a"].map((c, i) => (
        <circle key={c} cx={25 + 23 * i} cy="22" r="7" fill={c} />
      ))}
      <rect
        x="185"
        y="9"
        width="430"
        height="26"
        rx="7"
        fill={dark ? "#242733" : "white"}
      />
      <text x="400" y="27" textAnchor="middle" fontSize="15">
        {
          {
            resumate: "Resumate",
            churn: "Churn prediction",
            foodie: "FoodieAI",
          }[id]
        }
      </text>
      <g transform="translate(0 44)">
        {id === "resumate" ? <Review /> : <Streamlit food={id === "foodie"} />}
      </g>
    </svg>
  );
}
