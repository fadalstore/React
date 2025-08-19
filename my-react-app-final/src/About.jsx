
function About({ appName, version, creator }) {
  return (
    <div>
      <h2>Ku Saabsan {appName}</h2>
      <p><strong>Nooca:</strong> {version}</p>
      <p><strong>Sameeyay:</strong> {creator}</p>
      <p>Tani waa app-ka ugu horreeya ee React ah!</p>
    </div>
  );
}

export default About;
