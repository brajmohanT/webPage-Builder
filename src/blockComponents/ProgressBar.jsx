import "../css/ProgressBar.css";

const ProgressBar = () => {
  return (
    <div className="soiprogressbar" type="soiprogressbar">
      <div className="progress-step completed">
        <span className="step-number">1</span>
      </div>
      <div className="progress-line completed"></div>
      <div className="progress-step current">
        <span className="step-number">2</span>
      </div>
      <div className="progress-line"></div>
      <div className="progress-step">
        <span className="step-number">3</span>
      </div>
    </div>
  );
};

export default ProgressBar;
