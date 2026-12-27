export default function Mission() {
  return (
    <section className="y ysplit">
      <div>
        <h2>
          {"Our mission"}
        </h2>
        <p className="ybig">
          {"To make quality healthcare more accessible, transparent, and patient-centred by combining medical expertise with innovation and smart healthcare solutions."}
        </p>
        <a className="cta" href="https://carematicshealth.com/services/">
          {"Our Services"}
        </a>
      </div>
      <div className="ytiles">
        <div className="yc">
          <i className="i3 xl" style={{ "--ico": "url(/assets/icon-1.svg)" }} aria-hidden="true" />
          <h3>
            {"Leading hospitals"}
          </h3>
          <p>
            {"Trusted healthcare guidance across India’s leading hospitals and doctors."}
          </p>
        </div>
        <div className="yc">
          <i className="i3 xl" style={{ "--ico": "url(/assets/icon-2.svg)" }} aria-hidden="true" />
          <h3>
            {"24/7 patient support"}
          </h3>
          <p>
            {"Dedicated patient support for your healthcare journey."}
          </p>
        </div>
      </div>
    </section>
  );
}
