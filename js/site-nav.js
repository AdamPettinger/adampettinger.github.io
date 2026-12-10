class SiteNav extends HTMLElement {
    connectedCallback() {
        this.innerHTML = `
            <nav class="header__nav-wrap">

                <ul class="header__nav">
                    <li><a href="/index.html" title="">Home</a></li>
                    <li><a href="/page-cv.html" title="">CV</a></li>
                    <li><a href="/research/research.html" title="">Research</a></li>
                    <li class="has-children">
                        <a href="#0" title="">Hobbies</a>
                        <ul class="sub-menu">
                        <li><a href="/volleyball.html">Volleyball</a></li>
                        <li><a href="/creating/creating.html">Creating</a></li>
                        <li><a href="/baking.html">Baking</a></li>
                        </ul>
                    </li>
                    <!-- <li><a href="/category.html" title="">Life</a></li> -->
                </ul> <!-- end header__nav -->

                <ul class="header__social">
                    <li class="ss-email">
                        <a href="mailto:adam.l.pettinger@gmail.com">
                            <span class="screen-reader-text">Email</span>
                        </a>
                    </li>
                    <li class="ss-linkedin">
                        <a href="https://www.linkedin.com/in/adam-pettinger-24a40092/" target="_blank">
                            <span class="screen-reader-text">LinkedIn</span>
                        </a>
                    </li>
                    <li class="ss-github">
                        <a href="https://github.com/AdamPettinger" target="_blank">
                            <span class="screen-reader-text">GitHub</span>
                        </a>
                    </li>
                </ul>

            </nav> <!-- end header__nav-wrap -->
        `;
    }
}

customElements.define('site-nav', SiteNav);
