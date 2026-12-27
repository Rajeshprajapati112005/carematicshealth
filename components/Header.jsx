export default function Header() {
  return (
    <>
<div id="load" aria-hidden="true"><img src="/images/24d033f6.png" alt="" /><svg viewBox="0 0 200 60"><path pathLength="1" d="M0 30H60l8-8 8 14 9-32 11 44 9-18H200" /></svg></div>
<div id="bar"></div>
<nav aria-label="Main"><a className="logo" href="#top"><img src="/images/24d033f6.png" alt="Carematics Health" /></a><button id="menu" aria-expanded="false" aria-label="Menu"></button>
<ul><li><a href="#top">Home</a></li><li><a href="https://carematicshealth.com/about-us/">About Us</a></li><li><a href="https://carematicshealth.com/services/">Services</a></li><li><a href="https://carematicshealth.com/contact-us/">Contact Us</a></li><i id="pill" aria-hidden="true"></i></ul>
<a className="sos" href="tel:+918800503243"><small>24/7 emergency</small>+91 88005 03243</a><a className="cta" href="#book">Book Free Consultation</a></nav>
<a className="cta float" href="#book">Book Online</a>
    </>
  );
}
