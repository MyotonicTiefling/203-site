document.getElementById("203-header").innerHTML='<h1>The 203 Centre</h1><nav><ul><li><a href = "index.html">Home </a></li><li><a href="schedule.html">Schedule </a></li><li class="dropdown"><a href="resources.html">Resources </a><ul class="dropdown-menu"><li><a href="genderaffirmingcloset.html">Gender Affirming Closet</a></li><li><a href="info.html">Information</a></li><li><a href="library.html">Library</a></li></ul></li><li><a href="#203-footer">Contact Us </a></li></ul></nav><hr>'
document.getElementById("203-footer").innerHTML='<hr><ul><li><ul><h2 padding-left>The 203 Centre</h2><li><a href="mailto:the203@unb.ca">the203@unb.ca</a></li><li>21 Pacey Drive - Floor 2, Room 203</li><li>Fredericton, NB - Floor</li><li><a href="schedule.html">Schedule Mon-Fri</a></li></ul></li><li><ul><h2>Links</h2><li><a href="index.html">Home Page</a></li><li><a href="resources.html">Resources</a></li><li><a href="https://www.instagram.com/the203centre/" class="button">Instagram</a></li><li><a href="https://www.facebook.com/the203centre/" class="button">Facebook</a></li></ul></li><li><div class="contact-container"><form action="" class="contact-left"><div class="contact-left-title"><h2>Contact Us</h2></div><input type="text" name="name" placeholder="Your Name" class="contact-inputs" required><input type="email" name="email" placeholder="Your Email" class="contact-inputs" required><textarea name="message" placeholder="Message" class="contact-inputs" required></textarea><button type="submit">Submit</button></form><div class="contact-right"></div></div></li><li><h2>Map</h2><iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d11096.890068440693!2d-66.64140055!3d45.946837!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x4ca4221a913e9de1%3A0x2aa2b8275fd50a94!2sThe%20203%20Centre%20for%20Gender%20and%20Sexual%20Diversity!5e0!3m2!1sen!2sca!4v1796392566160!5m2!1sen!2sca" width="600" height="450" style="border:0;" allowfullscreen="" loading="lazy" referrerpolicy="strict-origin-when-cross-origin"></iframe></li></ul></html>'

let mon =[true, true, true, true, true, false];
let tue =[true, true, true, true, true, true];
let wed =[false, false, false, true, true, false];
let thu =[false, false, false, true, true, false];
let fri =[true, true, true, true, true, false];
let week =[mon,tue,wed,thu,fri];
let weeknames = ["mon","tue","wed","thu", "fri"]

let isOpen = false

week.forEach((day,dayIndex) => {
    let dayname=weeknames[dayIndex]
    day.forEach((time,timeIndex) => {
        let elementId = dayname + (timeIndex+1);
        document.getElementById(elementId).innerHTML=time?"<p>open</p>":"<p>closed</p>";
        if(time){document.getElementById(elementId).style.backgroundColor="#8080ff";}
    });
});