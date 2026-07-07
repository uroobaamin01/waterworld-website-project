var footer = document.getElementById("footer");

footer.innerHTML = `
<div class="footer-bg mt-5">

      <div class="container">
    
        <div class="row gy-4">
    
          <!-- Logo + About -->
          <div class="col-md-4 col-12">
            <img src="Assests/images/waterparklogo.png" class="mb-3 img-fluid" style="max-width:180px;">
            <p>
              WaterWorld, the award-winning Greek themed WaterPark in Ayia Napa, Cyprus.
              Spend a great day of fun with your family or friends! Ayia Napa’s No.1 attraction.
              Where myth becomes reality!
            </p>
          </div>
    
          <!-- About Links -->
          <div class="col-md-4 col-12">
            <h6 class="footer-title">ABOUT</h6>
            <ul class="list-unstyled">
              <li><a href="index.html" class="footer-anchor">Home</a></li>
              <li><a href="about.html" class="footer-anchor">About us</a></li>
              <li><a href="gallery.html" class="footer-anchor">Gallery</a></li>
              <li><a href="things to do.html" class="footer-anchor">Things to do</a></li>
              <li><a href="park information.html" class="footer-anchor">Park information</a></li>
              <li><a href="rides and attraction.html" class="footer-anchor">Rides Attractions</a></li>
              <li><a href="facilities.html" class="footer-anchor">Facilities</a></li>
              <li><a href="contact&location.html" class="footer-anchor">Contact & Location</a></li>
              <li><a href="booking tickets.html" class="footer-anchor">Book Tickets</a></li>
            </ul>
          </div>
    
          <!-- Info + Newsletter -->
          <div class="col-md-4 col-12">
            <h6 class="footer-title">INFO</h6>
    
            <p><i class="bi bi-geo-alt-fill"></i> 📍Ayia Thekla road 18 Ayia Napa, Famagusta, Cyprus</p>
            <p><i class="bi bi-telephone-fill"></i>📞 0349 2060484</p>
            <a href="mailto:contact@waterworldwaterpark.com" class="footer-email">
          contact@waterworldwaterpark.com
            </a>
            <h6 class="footer-title mt-3">NEWSLETTER</h6>
            <div class="d-flex flex-column flex-sm-row gap-2">
           <input 
  type="email"
  class="form-control"
  id="newsletterEmail"
  placeholder="Enter Your Email"
>

<div class="password-wrapper">
  <input 
    type="password"
    class="form-control newsletter-password"
    id="newsletterPassword"
    placeholder="Enter Password"
  >
  <span class="toggle-password" id="togglePassword">
    👁
  </span>
</div>

<button 
  class="btn btn-danger newsletter-btn"
  id="newsletterBtn"
>
  Sign Up
</button>



            </div>
          </div>
    
        </div>
      </div>
    </div>
    
    <!-- Footer Bottom -->
    <div class="footer-bottom">
      © 2025 — WaterWorld WaterPark — Ayia Napa, Cyprus — All Rights Reserved
      <span class="ms-3">PRIVACY POLICY</span> |
      <span class="ms-2">TERMS & CONDITIONS</span>
    </div>
    

`;