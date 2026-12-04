export function Hero() {
  return (
    <section id="hero" className="section-hero">
      <div className="hero_logo">
        <div className="s">S</div>
        <div className="n">n</div>
        <div className="a">a</div>
        <div className="p">p</div>
        <div className="a2">a</div>
      </div>
      <div className="hero_navbar">
        <div className="logo w-embed">
          <svg
            viewBox="0 0 44 32"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            {'\n'}
            <path
              d="M30.3184 0.5C32.418 0.5 34.2979 0.871094 35.958 1.61328C37.6182 2.3457 38.9316 3.37598 39.8984 4.7041C40.8555 6.03223 41.334 7.58008 41.334 9.34766C41.334 11.4961 40.6211 13.2197 39.1953 14.5186C37.7598 15.8076 35.8066 16.7695 33.3359 17.4043L29.9229 18.2832C28.8486 18.5566 27.9111 18.8691 27.1104 19.2207C26.2998 19.5625 25.6699 19.9922 25.2207 20.5098C25.0512 20.7013 24.9126 20.9121 24.8057 21.1426C24.8696 21.5691 24.9023 22.0173 24.9023 22.4873C24.9023 22.9523 24.8695 23.4023 24.8066 23.8379C24.9317 24.1432 25.0973 24.4311 25.3086 24.6992C25.8164 25.334 26.5195 25.832 27.418 26.1934C28.3066 26.5449 29.3418 26.7207 30.5234 26.7207C31.6562 26.7207 32.6816 26.5498 33.5996 26.208C34.5078 25.8662 35.2451 25.3486 35.8115 24.6553C36.3779 23.9619 36.7002 23.0928 36.7783 22.0479H42.125C42.0469 24.04 41.5293 25.7295 40.5723 27.1162C39.6055 28.5029 38.2676 29.5576 36.5586 30.2803C34.8398 31.0029 32.8135 31.3643 30.4795 31.3643C28.0771 31.3643 26.0312 30.9932 24.3418 30.251C23.4507 29.8567 22.6708 29.3819 22 28.8291C21.3292 29.3819 20.5493 29.8567 19.6582 30.251C17.9688 30.9932 15.9229 31.3643 13.5205 31.3643C11.1865 31.3643 9.16016 31.0029 7.44141 30.2803C5.73242 29.5576 4.39453 28.5029 3.42773 27.1162C2.4707 25.7295 1.95313 24.04 1.875 22.0479H7.22168C7.2998 23.0928 7.62207 23.9619 8.18848 24.6553C8.75488 25.3486 9.49219 25.8662 10.4004 26.208C11.3184 26.5498 12.3438 26.7207 13.4766 26.7207C14.6582 26.7207 15.6934 26.5449 16.582 26.1934C17.4805 25.832 18.1836 25.334 18.6914 24.6992C18.9026 24.4312 19.0673 24.1431 19.1924 23.8379C19.1295 23.4024 19.0977 22.9522 19.0977 22.4873C19.0977 22.0173 19.1294 21.5691 19.1934 21.1426C19.0865 20.9123 18.9487 20.7012 18.7793 20.5098C18.3301 19.9922 17.7002 19.5625 16.8896 19.2207C16.0889 18.8691 15.1514 18.5566 14.0771 18.2832L10.6641 17.4043C8.19336 16.7695 6.24023 15.8076 4.80469 14.5186C3.37891 13.2197 2.66602 11.4961 2.66602 9.34766C2.66602 7.58008 3.14453 6.03223 4.10156 4.7041C5.06836 3.37598 6.38184 2.3457 8.04199 1.61328C9.70215 0.871094 11.582 0.5 13.6816 0.5C15.8105 0.5 17.6758 0.871094 19.2773 1.61328C20.3342 2.09367 21.2414 2.6985 22 3.42676C22.7586 2.6985 23.6658 2.09367 24.7227 1.61328C26.3242 0.871094 28.1895 0.5 30.3184 0.5ZM30.3916 5.09961C28.7803 5.09961 27.4717 5.45605 26.4658 6.16895C25.4502 6.88184 24.874 7.87793 24.7373 9.15723H19.2627C19.126 7.87793 18.5498 6.88184 17.5342 6.16895C16.5283 5.45605 15.2197 5.09961 13.6084 5.09961C12.4756 5.09961 11.5039 5.27051 10.6934 5.6123C9.88281 5.9541 9.2627 6.41797 8.83301 7.00391C8.40332 7.58984 8.18359 8.25879 8.17383 9.01074C8.17383 9.63574 8.31543 10.1777 8.59863 10.6367C8.8916 11.0957 9.28711 11.4863 9.78516 11.8086C10.2832 12.1211 10.835 12.3848 11.4404 12.5996C12.0459 12.8145 12.6563 12.9951 13.2715 13.1416L16.084 13.8447C17.2168 14.1084 18.3057 14.4648 19.3506 14.9141C20.331 15.3317 21.2137 15.8515 22 16.4717C22.7863 15.8515 23.669 15.3317 24.6494 14.9141C25.6943 14.4648 26.7832 14.1084 27.916 13.8447L30.7285 13.1416C31.3437 12.9951 31.9541 12.8145 32.5596 12.5996C33.165 12.3848 33.7168 12.1211 34.2148 11.8086C34.7129 11.4863 35.1084 11.0957 35.4014 10.6367C35.6846 10.1777 35.8262 9.63574 35.8262 9.01074C35.8164 8.25879 35.5967 7.58984 35.167 7.00391C34.7373 6.41797 34.1172 5.9541 33.3066 5.6123C32.4961 5.27051 31.5244 5.09961 30.3916 5.09961Z"
              fill="currentcolor"
            />
            {'\n'}
          </svg>
        </div>
        <a href="#" className="button w-button">
          Order
        </a>
      </div>
      <div className="hero_bottom">
        <div className="hero_bottom-left">
          <div className="hero_bottom-sub-wrap">
            <p className="hero_sub">A New Standard for Instant Photography</p>
          </div>
          <div className="hero_bottom-sub-wrap">
            <p className="hero_sub">
              Ergonomic Design Made for Comfortable Shooting
            </p>
          </div>
        </div>
        <h1 className="hero_title">
          A new generation instant camera built for people who want better
          photos and real printed memories
        </h1>
      </div>
      <div className="hero_bg" />
    </section>
  );
}

export function About() {
  return (
    <section id="about" className="section-about">
      <div className="about_pin">
        <div className="about_content">
          <h2 className="about_title">
            Snapa is a new generation instant camera built for people who want
            better photos and real printed memories.
          </h2>
          <p className="about_sub">
            Instant photography reimagined with clean design, powerful features,
            and photographs worth keeping.
          </p>
        </div>
      </div>
    </section>
  );
}

export function CameraFeatures() {
  return (
    <section id="Characteristics" className="section-feauture-scroll">
      <div
        id="w-node-e1de0888-51ff-0f16-ae88-d33ea8004e46-04a25b14"
        className="feature-scroll_pin"
      >
        <div className="feature-scroll_image-wrap">
          <div className="feature-scroll_image-slide is-1">
            <img
              src="/assets/images/6a6b293eaba34143f681f67b_feuture-scroll_01.webp"
              loading="lazy"
              sizes="(max-width: 991px) 100vw, 60vw"
              srcSet="/assets/images/6a6b293eaba34143f681f67b_feuture-scroll_01-p-500.webp 500w, /assets/images/6a6b293eaba34143f681f67b_feuture-scroll_01-p-800.webp 800w, /assets/images/6a6b293eaba34143f681f67b_feuture-scroll_01-p-1080.webp 1080w, /assets/images/6a6b293eaba34143f681f67b_feuture-scroll_01-p-1600.webp 1600w, /assets/images/6a6b293eaba34143f681f67b_feuture-scroll_01.webp 1830w"
              alt="Snapa camera's 4-lens optical system"
              className="feature-scroll_img"
            />
          </div>
          <div className="feature-scroll_image-slide is-2">
            <img
              src="/assets/images/6a6b293efa34ad2ecf59fc2d_feuture-scroll_02.webp"
              loading="lazy"
              sizes="(max-width: 991px) 100vw, 60vw"
              srcSet="/assets/images/6a6b293efa34ad2ecf59fc2d_feuture-scroll_02-p-500.webp 500w, /assets/images/6a6b293efa34ad2ecf59fc2d_feuture-scroll_02-p-800.webp 800w, /assets/images/6a6b293efa34ad2ecf59fc2d_feuture-scroll_02-p-1080.webp 1080w, /assets/images/6a6b293efa34ad2ecf59fc2d_feuture-scroll_02-p-1600.webp 1600w, /assets/images/6a6b293efa34ad2ecf59fc2d_feuture-scroll_02.webp 1830w"
              alt="Snapa camera's sonar autofocus sensor"
              className="feature-scroll_img"
            />
          </div>
          <div className="feature-scroll_image-slide is-3">
            <img
              src="/assets/images/6a6b293ef1b3879973dca6ee_feuture-scroll_03.webp"
              loading="lazy"
              sizes="(max-width: 991px) 100vw, 60vw"
              srcSet="/assets/images/6a6b293ef1b3879973dca6ee_feuture-scroll_03-p-500.webp 500w, /assets/images/6a6b293ef1b3879973dca6ee_feuture-scroll_03-p-800.webp 800w, /assets/images/6a6b293ef1b3879973dca6ee_feuture-scroll_03-p-1080.webp 1080w, /assets/images/6a6b293ef1b3879973dca6ee_feuture-scroll_03-p-1600.webp 1600w, /assets/images/6a6b293ef1b3879973dca6ee_feuture-scroll_03.webp 1830w"
              alt="Snapa camera's integrated flash"
              className="feature-scroll_img"
            />
          </div>
          <div className="feature-scroll_image-slide is-4">
            <img
              src="/assets/images/6a6b293e1629e045a37311a4_feuture-scroll_04.webp"
              loading="lazy"
              sizes="(max-width: 991px) 100vw, 60vw"
              srcSet="/assets/images/6a6b293e1629e045a37311a4_feuture-scroll_04-p-500.webp 500w, /assets/images/6a6b293e1629e045a37311a4_feuture-scroll_04-p-800.webp 800w, /assets/images/6a6b293e1629e045a37311a4_feuture-scroll_04-p-1080.webp 1080w, /assets/images/6a6b293e1629e045a37311a4_feuture-scroll_04-p-1600.webp 1600w, /assets/images/6a6b293e1629e045a37311a4_feuture-scroll_04.webp 1830w"
              alt="Snapa camera printing a large-format instant photo"
              className="feature-scroll_img"
            />
          </div>
        </div>
        <div className="feature-scroll_list-wrap">
          <h2 className="feuture-scroll_title">Characteristics</h2>
          <div className="feature-scroll_list">
            <div className="feature-scroll_list-item">
              <div className="list-item_num">01.</div>
              <h3 className="list-item_title">4-Lens Optical System</h3>
              <div className="list-item_line" />
            </div>
            <div className="feature-scroll_list-item">
              <div className="list-item_num">02.</div>
              <h3 className="list-item_title">Sonar Autofocus</h3>
              <div className="list-item_line" />
            </div>
            <div className="feature-scroll_list-item">
              <div className="list-item_num">03.</div>
              <h3 className="list-item_title">Powerful Integrated Flash</h3>
              <div className="list-item_line" />
            </div>
            <div className="feature-scroll_list-item">
              <div className="list-item_num">04.</div>
              <h3 className="list-item_title">Large-Format Instant Printing</h3>
              <div className="list-item_line" />
            </div>
          </div>
        </div>
      </div>
      <div
        id="w-node-fc814bd1-33ea-338f-3b38-6cc5e41c80b6-04a25b14"
        className="feature-scroll_markers"
      >
        <div className="feature-scroll_marker" />
        <div className="feature-scroll_marker" />
        <div className="feature-scroll_marker" />
        <div className="feature-scroll_marker" />
      </div>
    </section>
  );
}

export function CameraDesign() {
  return (
    <section className="section-mask-scroll">
      <div
        id="w-node-_6023bd03-8320-3c08-b868-87e8c38fae05-04a25b14"
        className="mask-scroll_pin"
      >
        <div className="mask-scroll_screen is-1">
          <h2 className="scroll-mask_title">Flat Base + Stability</h2>
          <p className="scroll-mask_sub">
            A flat base allows the camera to stand securely on tables, shelves,
            or other flat surfaces.
          </p>
        </div>
        <div className="mask-scroll_screen is-2">
          <h2 className="scroll-mask_title">
            Physical Shutter <br />
            Button
          </h2>
          <p className="scroll-mask_sub">
            A mechanical shutter button with tactile feedback makes every shot
            feel deliberate.
          </p>
        </div>
        <div className="mask-scroll_screen is-3">
          <h2 className="scroll-mask_title">
            Thumb Rest
            <br />
            Built In
          </h2>
          <p className="scroll-mask_sub">
            A discreet rear thumb rest improves stability and control during
            one-handed shooting.
          </p>
        </div>
      </div>
      <div
        id="w-node-_6023bd03-8320-3c08-b868-87e8c38fae2f-04a25b14"
        className="mask-scroll_markers"
      >
        <div className="mask-scroll_marker" />
        <div className="mask-scroll_marker" />
        <div className="mask-scroll_marker" />
      </div>
    </section>
  );
}

export function Prints() {
  return (
    <section id="Print" className="section-big-print">
      <div className="big-print_pin">
        <div className="big-print_left">
          <h2 className="big-print_title">
            <span className="opacity big-print_title-lead">_</span>Bigg prints
            <span className="opacity">_</span>
          </h2>
          <div className="big-print_size">
            <div className="big-print_size-text">Print size:</div>
            <div className="big-print_size-num">
              3<span className="big-print_size-x">x</span>4
              <span className="opacity">_</span>
            </div>
            <div className="big-print_size-text">
              3 × 4 in Larger than most instant formats
            </div>
          </div>
          <p className="big-print_sub">
            Snapa prints photos in a larger format than standard instant
            cameras. More space for faces, textures, and composition — without
            compressing the image.
          </p>
        </div>
        <div className="big-print_img-wrap">
          <img
            src="/assets/images/6a70d6fe58ab09e58b836fd3_big-print.webp"
            loading="lazy"
            sizes="100vw"
            srcSet="/assets/images/6a70d6fe58ab09e58b836fd3_big-print-p-500.webp 500w, /assets/images/6a70d6fe58ab09e58b836fd3_big-print-p-800.webp 800w, /assets/images/6a70d6fe58ab09e58b836fd3_big-print-p-1080.webp 1080w, /assets/images/6a70d6fe58ab09e58b836fd3_big-print-p-1600.webp 1600w, /assets/images/6a70d6fe58ab09e58b836fd3_big-print.webp 1830w"
            alt="Large-format instant photo printed by Snapa camera"
            className="big-print_img"
          />
        </div>
      </div>
    </section>
  );
}

export function PresetGallery() {
  return (
    <section id="Choose" className="section-choose">
      <div
        id="w-node-_362e4db6-1f37-cc06-22b8-90f40f5bbbcb-04a25b14"
        className="choose_pin"
      >
        <div className="choose_circle-screen">
          <h2 className="choose_title">
            Choose<span className="opacity">_</span>
          </h2>
          <div className="choose_name-wrap">
            <div className="choose_name-list">
              <div className="choose_name">Powder Light</div>
              <div className="choose_name is-next">Honey Haze</div>
              <div className="choose_name is-next">Midnight Bloom</div>
              <div className="choose_name is-next">Moon Dust</div>
            </div>
          </div>
          <div className="choose_circles-wrap">
            <div className="choose_num">01</div>
            <div className="cirlces_lines-wrap">
              <div className="cirlces_triangle w-embed">
                <svg
                  viewBox="0 0 16 16"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  {'\n'}
                  <path
                    d="M14.5 7.13398C15.1667 7.51888 15.1667 8.48113 14.5 8.86603L5.5 14.0622C4.83333 14.4471 4 13.966 4 13.1962V2.80385C4 2.03405 4.83333 1.55292 5.5 1.93782L14.5 7.13398Z"
                    fill="#FFFDFF"
                  />
                  {'\n'}
                </svg>
              </div>
              <div className="cirlces_line-1" />
              <div className="cirlces_line-2" />
              <div className="cirlces_triangle reverse w-embed">
                <svg
                  viewBox="0 0 16 16"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  {'\n'}
                  <path
                    d="M14.5 7.13398C15.1667 7.51888 15.1667 8.48113 14.5 8.86603L5.5 14.0622C4.83333 14.4471 4 13.966 4 13.1962V2.80385C4 2.03405 4.83333 1.55292 5.5 1.93782L14.5 7.13398Z"
                    fill="#FFFDFF"
                  />
                  {'\n'}
                </svg>
              </div>
              <div className="cirlces_line-3" />
            </div>
            <img
              src="/assets/images/6a70e6f89f2c49e88cc6d762_circle.svg"
              loading="lazy"
              alt=""
              className="choose_circle"
            />
          </div>
        </div>
        <div className="choose_screen is-1" />
        <div className="choose_screen is-2" />
        <div className="choose_screen is-3" />
        <div className="choose_screen is-4" />
        <div className="choose_footer">
          <div className="choose_footer-text-wrap">
            <div className="footer_text-1">April 2026</div>
            <div className="footer_text-2">Italy</div>
          </div>
        </div>
      </div>
      <div
        id="w-node-_362e4db6-1f37-cc06-22b8-90f40f5bbbdf-04a25b14"
        className="choose_markers"
      >
        <div className="choose_marker" />
        <div className="choose_marker" />
        <div className="choose_marker" />
        <div className="choose_marker" />
      </div>
      <div
        id="w-node-d5569193-ddf3-1f26-5806-0a388fec26ac-04a25b14"
        className="choose_shrink-marker"
      />
    </section>
  );
}

export function PresetDetails() {
  return (
    <section id="presets" className="section-presets">
      <div className="presets_pin">
        <h2 className="presets_title">
          Presets <br />
          that shape your image
        </h2>
        <div className="presets_text-row">
          <p className="presets_text text-1">
            More space for detail, faces, and atmosphere in&nbsp;every
            photograph.
          </p>
          <p className="presets_text text-2">
            Natural tones and balanced contrast that stay vivid over time.
          </p>
        </div>
        <div className="presets_text-row--bottom">
          <p className="presets_text text-3">
            Thick, tactile paper designed to feel as good as it looks.
          </p>
          <p className="presets_text text-4">
            A real photograph you can hold, keep, and share.
          </p>
        </div>
      </div>
    </section>
  );
}

export function PhoneApp() {
  return (
    <section id="mobile-app" className="section-control">
      <div
        id="w-node-_387985ea-5902-b325-d988-17157bf1cf06-04a25b14"
        className="control_pin"
      >
        <div className="control_title-item">
          <h2 className="control_title">
            Control <span className="no-wrap">the Shoot</span>{' '}
            <span className="no-wrap">from your Phone</span>
          </h2>
          <p className="control_sub">
            Snapa connects to a mobile app for iOS{' '}
            <span className="text-span-3">and Android,</span> turning your
            smartphone into <span className="text-span-4">a remote</span>{' '}
            viewfinder and control center.
          </p>
        </div>
        <div className="control_item step-4">
          <div className="control_item-line" />
          <h3 className="control_item-title step-4">
            Print from your smartphone gallery
          </h3>
          <p className="control_item-sub step-4">
            Send selected images from your phone to the camera and print them
            instantly.
          </p>
        </div>
        <div className="control_item step-3">
          <div className="control_item-line" />
          <h3 className="control_item-title">Pre-Shot Adjustments</h3>
          <p className="control_item-sub">
            Fine-tune light, brightness, and camera settings in the app before
            capturing the image.
          </p>
        </div>
        <div className="control_item step-2">
          <div className="control_item-line" />
          <h3 className="control_item-title">Remote shutter release</h3>
          <p className="control_item-sub">
            Trigger the camera from your phone to shoot hands-free and stay in
            the frame.
          </p>
        </div>
        <div className="control_item step-1">
          <div className="control_item-line" />
          <h3 className="control_item-title">Live preview on your phone</h3>
          <p className="control_item-sub">
            See the exact composition and framing in real time before taking the
            shot.
          </p>
        </div>
        <div className="control_phone-wrap">
          <img
            src="/assets/images/6a7307133535591f2f8475b2_phone-screen-4.webp"
            loading="lazy"
            sizes="100vw"
            srcSet="/assets/images/6a7307133535591f2f8475b2_phone-screen-4-p-500.webp 500w, /assets/images/6a7307133535591f2f8475b2_phone-screen-4.webp 679w"
            alt="Snapa app screen for printing photos from phone gallery"
            className="control_phone-screen step-4"
          />
          <img
            src="/assets/images/6a7307137da25f8f1eb23193_phone-screen-3.webp"
            loading="lazy"
            sizes="100vw"
            srcSet="/assets/images/6a7307137da25f8f1eb23193_phone-screen-3-p-500.webp 500w, /assets/images/6a7307137da25f8f1eb23193_phone-screen-3.webp 679w"
            alt="Snapa app pre-shot adjustment controls screen"
            className="control_phone-screen step-3"
          />
          <img
            src="/assets/images/6a730713d4ee8f25b8352f5d_phone-screen-2.webp"
            loading="lazy"
            sizes="100vw"
            srcSet="/assets/images/6a730713d4ee8f25b8352f5d_phone-screen-2-p-500.webp 500w, /assets/images/6a730713d4ee8f25b8352f5d_phone-screen-2.webp 679w"
            alt="Snapa app remote shutter release screen"
            className="control_phone-screen step-2"
          />
          <img
            src="/assets/images/6a73012583d4a9bbf6739eb0_phone-screen-1.webp"
            loading="lazy"
            sizes="100vw"
            srcSet="/assets/images/6a73012583d4a9bbf6739eb0_phone-screen-1-p-500.webp 500w, /assets/images/6a73012583d4a9bbf6739eb0_phone-screen-1.webp 680w"
            alt="Snapa app live preview screen showing camera viewfinder"
            className="control_phone-screen step-1"
          />
          <img
            src="/assets/images/6a73005ff4ea42dc2234a175_iPhone.webp"
            loading="lazy"
            sizes="100vw"
            srcSet="/assets/images/6a73005ff4ea42dc2234a175_iPhone-p-500.webp 500w, /assets/images/6a73005ff4ea42dc2234a175_iPhone.webp 699w"
            alt="iPhone displaying the Snapa app"
            className="control_phone"
          />
        </div>
        <div className="control_steps-wrap">
          <div className="control_step step-1">
            <div className="step_num-wrap">
              <div className="text-block">01</div>
            </div>
            <div className="step_title">Live Preview</div>
          </div>
          <div className="control_step step-2">
            <div className="step_num-wrap">
              <div>02</div>
            </div>
            <div className="step_title">Remote shutter release</div>
          </div>
          <div className="control_step step-3">
            <div className="step_num-wrap">
              <div>03</div>
            </div>
            <div className="step_title">Pre-Shot Adjustments</div>
          </div>
          <div className="control_step step-4">
            <div className="step_num-wrap">
              <div>04</div>
            </div>
            <div className="step_title">Print from your smartphone gallery</div>
          </div>
        </div>
      </div>
      <div
        id="w-node-ec2f703e-6582-78fd-972e-866e373c7295-04a25b14"
        className="control_markers"
      >
        <div className="control_marker" />
        <div className="control_marker" />
        <div className="control_marker" />
        <div className="control_marker" />
        <div className="control_marker" />
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer id="footer" className="footer">
      <h2 className="footer_title">
        Make <span className="no-wrap-footer">Moments Physical</span>
      </h2>
      <div className="footer_content">
        <div className="footer_content-top">
          <div className="footer_content-top-col-3">
            <div className="footer_content-box">
              <div className="footer_link-title">
                Design concept / web design
              </div>
              <a
                href="http://t.me/mary_beruleva"
                target="_blank"
                className="footer_link"
              >
                Mary Beruleva
              </a>
            </div>
            <div className="footer_content-box">
              <div className="footer_link-title">Develop</div>
              <a
                href="http://t.me/art_kalinin"
                target="_blank"
                className="footer_link"
              >
                Artem Kalinin
              </a>
            </div>
            <div className="footer_content-box">
              <div className="footer_link-title">Art direction</div>
              <a
                href="https://agency.uprock.ru/"
                target="_blank"
                className="footer_link"
              >
                UPROCK agency
              </a>
            </div>
          </div>
          <div className="footer_content-top-col-2">
            <div className="logo w-embed">
              <svg
                viewBox="0 0 44 32"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                {'\n'}
                <path
                  d="M30.3184 0.5C32.418 0.5 34.2979 0.871094 35.958 1.61328C37.6182 2.3457 38.9316 3.37598 39.8984 4.7041C40.8555 6.03223 41.334 7.58008 41.334 9.34766C41.334 11.4961 40.6211 13.2197 39.1953 14.5186C37.7598 15.8076 35.8066 16.7695 33.3359 17.4043L29.9229 18.2832C28.8486 18.5566 27.9111 18.8691 27.1104 19.2207C26.2998 19.5625 25.6699 19.9922 25.2207 20.5098C25.0512 20.7013 24.9126 20.9121 24.8057 21.1426C24.8696 21.5691 24.9023 22.0173 24.9023 22.4873C24.9023 22.9523 24.8695 23.4023 24.8066 23.8379C24.9317 24.1432 25.0973 24.4311 25.3086 24.6992C25.8164 25.334 26.5195 25.832 27.418 26.1934C28.3066 26.5449 29.3418 26.7207 30.5234 26.7207C31.6562 26.7207 32.6816 26.5498 33.5996 26.208C34.5078 25.8662 35.2451 25.3486 35.8115 24.6553C36.3779 23.9619 36.7002 23.0928 36.7783 22.0479H42.125C42.0469 24.04 41.5293 25.7295 40.5723 27.1162C39.6055 28.5029 38.2676 29.5576 36.5586 30.2803C34.8398 31.0029 32.8135 31.3643 30.4795 31.3643C28.0771 31.3643 26.0312 30.9932 24.3418 30.251C23.4507 29.8567 22.6708 29.3819 22 28.8291C21.3292 29.3819 20.5493 29.8567 19.6582 30.251C17.9688 30.9932 15.9229 31.3643 13.5205 31.3643C11.1865 31.3643 9.16016 31.0029 7.44141 30.2803C5.73242 29.5576 4.39453 28.5029 3.42773 27.1162C2.4707 25.7295 1.95313 24.04 1.875 22.0479H7.22168C7.2998 23.0928 7.62207 23.9619 8.18848 24.6553C8.75488 25.3486 9.49219 25.8662 10.4004 26.208C11.3184 26.5498 12.3438 26.7207 13.4766 26.7207C14.6582 26.7207 15.6934 26.5449 16.582 26.1934C17.4805 25.832 18.1836 25.334 18.6914 24.6992C18.9026 24.4312 19.0673 24.1431 19.1924 23.8379C19.1295 23.4024 19.0977 22.9522 19.0977 22.4873C19.0977 22.0173 19.1294 21.5691 19.1934 21.1426C19.0865 20.9123 18.9487 20.7012 18.7793 20.5098C18.3301 19.9922 17.7002 19.5625 16.8896 19.2207C16.0889 18.8691 15.1514 18.5566 14.0771 18.2832L10.6641 17.4043C8.19336 16.7695 6.24023 15.8076 4.80469 14.5186C3.37891 13.2197 2.66602 11.4961 2.66602 9.34766C2.66602 7.58008 3.14453 6.03223 4.10156 4.7041C5.06836 3.37598 6.38184 2.3457 8.04199 1.61328C9.70215 0.871094 11.582 0.5 13.6816 0.5C15.8105 0.5 17.6758 0.871094 19.2773 1.61328C20.3342 2.09367 21.2414 2.6985 22 3.42676C22.7586 2.6985 23.6658 2.09367 24.7227 1.61328C26.3242 0.871094 28.1895 0.5 30.3184 0.5ZM30.3916 5.09961C28.7803 5.09961 27.4717 5.45605 26.4658 6.16895C25.4502 6.88184 24.874 7.87793 24.7373 9.15723H19.2627C19.126 7.87793 18.5498 6.88184 17.5342 6.16895C16.5283 5.45605 15.2197 5.09961 13.6084 5.09961C12.4756 5.09961 11.5039 5.27051 10.6934 5.6123C9.88281 5.9541 9.2627 6.41797 8.83301 7.00391C8.40332 7.58984 8.18359 8.25879 8.17383 9.01074C8.17383 9.63574 8.31543 10.1777 8.59863 10.6367C8.8916 11.0957 9.28711 11.4863 9.78516 11.8086C10.2832 12.1211 10.835 12.3848 11.4404 12.5996C12.0459 12.8145 12.6563 12.9951 13.2715 13.1416L16.084 13.8447C17.2168 14.1084 18.3057 14.4648 19.3506 14.9141C20.331 15.3317 21.2137 15.8515 22 16.4717C22.7863 15.8515 23.669 15.3317 24.6494 14.9141C25.6943 14.4648 26.7832 14.1084 27.916 13.8447L30.7285 13.1416C31.3437 12.9951 31.9541 12.8145 32.5596 12.5996C33.165 12.3848 33.7168 12.1211 34.2148 11.8086C34.7129 11.4863 35.1084 11.0957 35.4014 10.6367C35.6846 10.1777 35.8262 9.63574 35.8262 9.01074C35.8164 8.25879 35.5967 7.58984 35.167 7.00391C34.7373 6.41797 34.1172 5.9541 33.3066 5.6123C32.4961 5.27051 31.5244 5.09961 30.3916 5.09961Z"
                  fill="currentcolor"
                />
                {'\n'}
              </svg>
            </div>
          </div>
          <div className="footer_content-top-col-1">
            <div className="footer_menu-title">Menu</div>
            <nav className="footer_nav-menu">
              <a
                href="#Characteristics"
                data-scroll-offset-rem="5"
                className="footer_nav-link"
              >
                Camera
              </a>
              <a
                href="#Print"
                data-scroll-offset-vh="200"
                className="footer_nav-link"
              >
                Prints
              </a>
              <a
                href="#Choose"
                data-scroll-offset-rem="5"
                className="footer_nav-link"
              >
                Presets
              </a>
              <a
                href="#mobile-app"
                data-scroll-offset-rem="5"
                className="footer_nav-link"
              >
                Mobile App
              </a>
              <div id="order" className="footer_nav-link">
                Order
              </div>
            </nav>
          </div>
        </div>
      </div>
      <div className="footer_bg" />
    </footer>
  );
}
