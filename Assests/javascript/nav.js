var nav=document.getElementById("navbar");

nav.innerHTML=`
 <nav class="navbar navbar-expand-lg custom-navbar">
        <div class="container-fluid px-4">

            <!-- Logo -->
            <a class="navbar-brand d-flex align-items-center" href="index.html">
                <img src="Assests/images/waterparklogo.png" alt="Water World" class="logo">
            </a>

            <!-- Toggle Button -->
            <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#mainNavbar">
                <span class="navbar-toggler-icon"></span>
            </button>

            <!-- Menu -->
            <div class="collapse navbar-collapse justify-content-center" id="mainNavbar">
                <ul class="navbar-nav gap-lg-4 text-center">
                    <li class="nav-item">
                        <a class="nav-link" href="index.html">Home</a>
                    </li>
                    <li class="nav-item">
                        <a class="nav-link" href="about.html">About Us</a>
                    </li>
                    <li class="nav-item">
                        <a class="nav-link" href="gallery.html">Gallery</a>
                    </li>
                    <li class="nav-item dropdown">
                        <a class="nav-link dropdown-toggle" href="things to do.html" id="navbarDropdown" role="button"
                            data-bs-toggle="dropdown" aria-expanded="false">
                            Things To Do
                        </a>
                        <ul class="dropdown-menu" aria-labelledby="navbarDropdown">
                            <li><a class="dropdown-item" href="park information.html">Park Information</a></li>
                            <li><a class="dropdown-item" href="rides and attraction.html">Rides and Slides</a></li>
                            <li><a class="dropdown-item" href="EMW carts.html">Emw Go Carts</a></li>
                            <li><a class="dropdown-item" href="foods and drinks.html">Food Zone</a></li>
                        </ul>
                    </li>
                    <li class="nav-item">
                        <a class="nav-link" href="facilities.html">Facilities</a>
                    </li>
                    <li class="nav-item">
                        <a class="nav-link" href="contact&location.html">Contact & Location</a>
                    </li>
                </ul>
            </div>
            <div class="d-none d-lg-block">
             <a href="booking tickets.html"> <button class="contact-btn">Book Tickits</button></a>
                
            </div>


        </div>
    </nav>

`;