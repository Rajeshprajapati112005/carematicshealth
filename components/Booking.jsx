export default function Booking() {
  return (
    <>
<section className="y ysplit" id="book"><div><h2>Healthcare should feel smarter, simpler, and more human.</h2><p>Have questions? We are here to help.</p><div className="yrow"><i className="i3" style={{"--ico": "url(/images/feab8769.svg)"}} aria-hidden="true"></i><a href="tel:+918800503243">+91 88005 03243</a></div></div><form id="f"><label>Name<input name="Name" required autoComplete="name" /></label><label>Email address<input type="email" name="Email" required autoComplete="email" /></label><label>Phone number<input type="tel" name="Phone" required autoComplete="tel" /></label><label>Health category<select name="Category" id="cat" required><option value="">Select category</option></select></label><label className="wide">Message<textarea name="Message" rows="4"></textarea></label><div className="wide"><button className="cta">Book an Appointment</button><p id="note" role="status" style={{"marginTop": "14px"}}>This opens your email app with the request filled in.</p></div></form></section>
    </>
  );
}
