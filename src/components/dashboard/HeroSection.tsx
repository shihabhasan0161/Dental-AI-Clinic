import { Sparkles, ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";
import Button from "../ui/Button";
import heroTooth from "../../assets/images/hero-tooth.png";

// main container
const heroStyles =
  "relative flex items-center w-full min-h-[332px] bg-hero rounded-hero overflow-hidden px-6 sm:px-8 lg:px-11 py-10";
// background artwork
const artworkStyles =
  "absolute inset-y-0 right-0 hidden md:block w-[67.3%] h-full object-cover object-right pointer-events-none";
// gradient overlay
const gradientStyles =
  "absolute inset-y-0 left-[32%] hidden md:block w-[30%] bg-gradient-to-r from-hero to-transparent pointer-events-none";
// contain wrapper
const contentStyles =
  "relative z-10 flex flex-col items-start gap-[17px] w-full md:max-w-[55%] lg:max-w-[500px]";
// assistant label
const assistantStyles =
  "flex items-center gap-[9px] text-primary-dark text-base font-semibold";
// heading and description
const textContainerStyles =
  "flex flex-col gap-2.5";
const headingStyles =
  "text-[32px] sm:text-[38px] lg:text-[45px] font-bold leading-[1.18] tracking-[-0.038em] text-ink";
const descriptionStyles =
  "text-base lg:text-lg leading-[1.5] text-ink max-w-[430px]";
// button container
const actionStyles =
  "flex flex-wrap items-center gap-3 py-1";

const HeroSection = () => {
  const navigate = useNavigate();

  return (
    <section className={heroStyles}>
      {/* Background artwork */}
      <img src={heroTooth} alt="" className={artworkStyles} />

      {/* Gradient overlay */}
      <div className={gradientStyles} aria-hidden="true" />

      {/* Main content */}
      <div className={contentStyles}>
        {/* Assistant label */}
        <div className={assistantStyles}>
          <Sparkles size={21} aria-hidden="true" />
          <span>enamAI / Dental assistant</span>
        </div>

        {/* Heading and description */}
        <div className={textContainerStyles}>
          <h2 className={headingStyles}>
            How can we help today?
          </h2>

          <p className={descriptionStyles}>
            Tell enamAI what’s bothering you, get a summary for
            your dentist, or book a visit directly.
          </p>
        </div>

        {/* Action buttons */}
        <div className={actionStyles}>
          <Button
            label="Start symptom check"
            variant="primary"
            icon={<ArrowRight size={19} aria-hidden="true" />}
            onClick={() => navigate("/chat")}
          />

          <Button
            label="Book a visit"
            variant="secondary"
            onClick={() => navigate("/booking")}
          />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
