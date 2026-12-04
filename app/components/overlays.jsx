export function Preloader() {
  return (
    <div className="preloader">
      <div className="preloader_logo">
        <div className="s">S</div>
        <div className="n">n</div>
        <div className="a">a</div>
        <div className="p">p</div>
        <div className="a2">a</div>
      </div>
    </div>
  );
}

export function OrderPopup() {
  return (
    <div className="popup-order">
      <div className="order_header">
        <img
          src="/assets/images/6a7449772d47aa78245ed471_logo-dark.svg"
          loading="lazy"
          width="44"
          height="32"
          alt="Snapa"
          className="order_logo"
        />
        <div className="order_close-btn">
          <div className="order_close-btn-icon w-embed">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              {'\n'}
              <path
                d="M12.9398 12L18.4665 6.47329C18.5757 6.34576 18.6328 6.18171 18.6263 6.01393C18.6198 5.84614 18.5503 5.68698 18.4315 5.56825C18.3128 5.44952 18.1536 5.37997 17.9859 5.37349C17.8181 5.36701 17.654 5.42408 17.5265 5.53329L11.9998 11.06L6.47315 5.52663C6.34762 5.40109 6.17735 5.33057 5.99982 5.33057C5.82228 5.33057 5.65202 5.40109 5.52649 5.52663C5.40095 5.65216 5.33042 5.82243 5.33042 5.99996C5.33042 6.1775 5.40095 6.34776 5.52649 6.47329L11.0598 12L5.52649 17.5266C5.4567 17.5864 5.40002 17.6599 5.36 17.7426C5.31999 17.8254 5.2975 17.9154 5.29395 18.0073C5.29041 18.0991 5.30588 18.1906 5.33939 18.2762C5.37291 18.3617 5.42375 18.4394 5.48872 18.5044C5.55369 18.5694 5.63139 18.6202 5.71694 18.6537C5.80249 18.6872 5.89404 18.7027 5.98586 18.6992C6.07767 18.6956 6.16776 18.6731 6.25047 18.6331C6.33318 18.5931 6.40672 18.5364 6.46649 18.4666L11.9998 12.94L17.5265 18.4666C17.654 18.5758 17.8181 18.6329 17.9859 18.6264C18.1536 18.62 18.3128 18.5504 18.4315 18.4317C18.5503 18.3129 18.6198 18.1538 18.6263 17.986C18.6328 17.8182 18.5757 17.6542 18.4665 17.5266L12.9398 12Z"
                fill="currentcolor"
              />
              {'\n'}
            </svg>
          </div>
        </div>
      </div>
      <div data-lenis-prevent="true" className="order_content-wrap">
        <img
          src="/assets/images/6a744321584b9c46e54d5d1c_order.webp"
          loading="lazy"
          width="1830"
          height="1840"
          sizes="100vw"
          srcSet="/assets/images/6a744321584b9c46e54d5d1c_order-p-500.webp 500w, /assets/images/6a744321584b9c46e54d5d1c_order-p-800.webp 800w, /assets/images/6a744321584b9c46e54d5d1c_order-p-1080.webp 1080w, /assets/images/6a744321584b9c46e54d5d1c_order-p-1600.webp 1600w, /assets/images/6a744321584b9c46e54d5d1c_order.webp 1830w"
          alt="Snapa instant camera"
          className="order_img"
        />
        <div className="order-form w-form">
          <p className="form_title">
            <span className="text-grey">Purchase your</span>
            <br />
            Snapa Instant Camera
          </p>
          <form
            id="wf-form-Order"
            name="wf-form-Order"
            data-name="Order"
            method="post"
            className="form-content"
            noValidate
          >
            <div className="form_products-list">
              <div className="form_products-group">
                <div className="form_group-title">
                  This is some text inside of a div block.
                </div>
                <div className="form_cards-wrap">
                  <label className="product-card w-radio">
                    <input
                      className="w-form-formradioinput product-card_item w-radio-input"
                      data-price="250"
                      name="Camera"
                      data-name="Camera"
                      type="radio"
                      id="Pearl"
                      required
                      defaultChecked
                      defaultValue="Pearl"
                    />
                    <span
                      className="product-card_title w-form-label"
                      htmlFor="Pearl"
                    >
                      Pearl
                    </span>
                    <div className="product-card_price">$250</div>
                    <img
                      src="/assets/images/6a746685fc28e421fdebf4e2_snapa-Pearl.webp"
                      loading="lazy"
                      alt="Snapa instant camera in Pearl"
                      className="product-card_image"
                    />
                  </label>
                  <label data-price="250" className="product-card w-radio">
                    <input
                      type="radio"
                      name="Camera"
                      id="Matte-Black"
                      data-name="Camera"
                      required
                      data-price="275"
                      className="w-form-formradioinput product-card_item w-radio-input"
                      defaultValue="Matte Black"
                    />
                    <span
                      className="product-card_title w-form-label"
                      htmlFor="Matte-Black"
                    >
                      Matte Black
                    </span>
                    <div className="product-card_price">$275</div>
                    <img
                      loading="lazy"
                      src="/assets/images/6a746685a9b02f5de82c4fdf_snapa-MatteBlack.webp"
                      alt="Snapa instant camera in Matte Black"
                      className="product-card_image"
                    />
                  </label>
                  <label data-price="250" className="product-card w-radio">
                    <input
                      type="radio"
                      name="Camera"
                      id="Soft-Beige"
                      data-name="Camera"
                      required
                      data-price="275"
                      className="w-form-formradioinput product-card_item w-radio-input"
                      defaultValue="Soft Beige"
                    />
                    <span
                      className="product-card_title w-form-label"
                      htmlFor="Soft-Beige"
                    >
                      Soft Beige
                    </span>
                    <div className="product-card_price">$275</div>
                    <img
                      loading="lazy"
                      src="/assets/images/6a7466858745e8c281e79f3e_snapa-SoftBeige.webp"
                      alt="Snapa instant camera in Soft Beige"
                      className="product-card_image"
                    />
                  </label>
                </div>
              </div>
              <div className="form_products-group">
                <div className="form_group-title">Choose your Accessories</div>
                <div className="form_cards-wrap">
                  <label className="w-checkbox product-card">
                    <input
                      type="checkbox"
                      id="Extra-Paper-Pack"
                      name="Extra-Paper-Pack"
                      data-name="Extra Paper Pack"
                      data-price="15"
                      className="w-checkbox-input product-card_item"
                    />
                    <span
                      className="product-card_title w-form-label"
                      htmlFor="Extra-Paper-Pack"
                    >
                      Extra Paper Pack
                    </span>
                    <div className="product-card_price">$15</div>
                    <img
                      loading="lazy"
                      src="/assets/images/6a746684fd21e46b8c889052_Extra-Paper-Pack.webp"
                      alt="Snapa extra instant paper pack"
                      className="product-card_image"
                    />
                  </label>
                  <label className="w-checkbox product-card">
                    <input
                      type="checkbox"
                      id="Camera-Strap"
                      name="Camera-Strap"
                      data-name="Camera Strap"
                      data-price="50"
                      className="w-checkbox-input product-card_item"
                    />
                    <span
                      className="product-card_title w-form-label"
                      htmlFor="Camera-Strap"
                    >
                      Camera Strap
                    </span>
                    <div className="product-card_price">$50</div>
                    <img
                      loading="lazy"
                      src="/assets/images/6a746685df467e11b4ef40d8_Camera-Strap.webp"
                      alt="Snapa camera strap"
                      className="product-card_image"
                    />
                  </label>
                  <label className="w-checkbox product-card">
                    <input
                      type="checkbox"
                      id="Protective-Case"
                      name="Protective-Case"
                      data-name="Protective Case"
                      data-price="75"
                      className="w-checkbox-input product-card_item"
                    />
                    <span
                      className="product-card_title w-form-label"
                      htmlFor="Protective-Case"
                    >
                      Protective Case
                    </span>
                    <div className="product-card_price">$75</div>
                    <img
                      loading="lazy"
                      src="/assets/images/6a746685dc18d86eaa4682a9_Protective-Case.webp"
                      alt="Snapa protective case"
                      className="product-card_image"
                    />
                  </label>
                </div>
              </div>
            </div>
            <div className="form_bottom">
              <div className="form_inputs-grid">
                <div
                  id="w-node-c8bf3db0-9c05-4339-aa37-6b6159ae9ed2-04a25b14"
                  className="form_group-title"
                >
                  Shipping Information
                </div>
                <div className="form_field">
                  <input
                    className="input w-input"
                    maxLength="256"
                    name="First-Name"
                    data-name="First Name"
                    placeholder="First Name"
                    type="text"
                    id="First-Name"
                    required
                  />
                  <div className="form_field-error">This field is required</div>
                </div>
                <div className="form_field">
                  <input
                    className="input w-node-bb2edaa2-4a18-c89c-02f2-f703dcf88855-04a25b14 w-input"
                    maxLength="256"
                    name="Last-Name"
                    data-name="Last Name"
                    placeholder="Last Name"
                    type="text"
                    id="Last-Name"
                    required
                  />
                  <div className="form_field-error">This field is required</div>
                </div>
                <div className="form_field">
                  <input
                    className="input w-node-_55be3622-dbcb-ed95-00af-f22cfacc729e-04a25b14 w-input"
                    maxLength="256"
                    name="Phone"
                    data-name="Phone"
                    placeholder="Phone"
                    type="tel"
                    id="Phone"
                    required
                  />
                  <div className="form_field-error">This field is required</div>
                </div>
                <div className="form_field">
                  <input
                    className="input w-node-_15c7148c-88fa-d677-5d09-c435fa6787fb-04a25b14 w-input"
                    maxLength="256"
                    name="Country"
                    data-name="Country"
                    placeholder="Country"
                    type="text"
                    id="Country"
                    required
                  />
                  <div className="form_field-error">This field is required</div>
                </div>
                <div className="form_field">
                  <input
                    className="input w-node-_17d49f87-7b1e-a5a7-cc1b-35f7db108f89-04a25b14 w-input"
                    maxLength="256"
                    name="City"
                    data-name="City"
                    placeholder="City"
                    type="text"
                    id="City"
                    required
                  />
                  <div className="form_field-error">This field is required</div>
                </div>
                <div className="form_field">
                  <input
                    className="input w-node-_35fcc4bb-5b87-c14c-0b2e-56e45706f057-04a25b14 w-input"
                    maxLength="256"
                    name="Address"
                    data-name="Address"
                    placeholder="Address"
                    type="text"
                    id="Address"
                    required
                  />
                  <div className="form_field-error">This field is required</div>
                </div>
              </div>
              <div className="form_total">
                <div className="order-form_total-value">$250</div>
                <input
                  type="submit"
                  data-wait=".."
                  className="form_button w-button"
                  value="Order"
                />
              </div>
            </div>
          </form>
          <div className="form_success w-form-done">
            <div className="form_success-wrap">
              <div className="form_success-text">
                Your selections are complete.
                <br />
                This preview does not place an order.
              </div>
              <a href="#" className="form_button w-button">
                Close popup
              </a>
            </div>
          </div>
          <div className="form_error-wrap w-form-fail">
            <div className="form_error-text">
              Oops! Something went wrong while submitting the form. Please, try
              again!
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
