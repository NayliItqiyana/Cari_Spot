export default function CafeBackground() {
  return (
    <div className="cafe-bg" aria-hidden="true">
      <div className="cafe-glow glow-one" />
      <div className="cafe-glow glow-two" />
      <div className="cafe-window">
        <span className="window-line line-one" />
        <span className="window-line line-two" />
        <span className="window-light" />
      </div>

      <div className="lamp lamp-one"><span /></div>
      <div className="lamp lamp-two"><span /></div>
      <div className="lamp lamp-three"><span /></div>

      <div className="steam steam-one"><i /></div>
      <div className="steam steam-two"><i /></div>
      <div className="steam steam-three"><i /></div>

      

      <div className="plant">
        <span className="leaf leaf-one" />
        <span className="leaf leaf-two" />
        <span className="leaf leaf-three" />
        <span className="leaf leaf-four" />
        <span className="pot" />
      </div>

      <div className="cafe-table" />
      <div className="ambient-dots dots-one" />
      <div className="ambient-dots dots-two" />
      <div className="ambient-dots dots-three" />
    </div>
  );
}
