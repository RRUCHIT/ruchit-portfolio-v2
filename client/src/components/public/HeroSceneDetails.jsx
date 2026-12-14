export default function HeroSceneDetails({ name }) {
  const firstName = name?.split(' ')[0] || 'Ruchit';

  return (
    <>
      <span className="hero-scene-name">{firstName}&apos;s workbench</span>
      <div className="hero-scene-tags" aria-hidden="true">
        <span className="hero-scene-tag hero-scene-tag-react">React</span>
        <span className="hero-scene-tag hero-scene-tag-node">Node.js</span>
        <span className="hero-scene-tag hero-scene-tag-mongo">MongoDB</span>
        <span className="hero-scene-tag hero-scene-tag-security">Cyber Security</span>
      </div>
    </>
  );
}
