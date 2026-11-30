
$(document).ready(function() {
  $(document).on('click', '.btn-buyNow', function() {
    var _variantID = $('#product-selectors').val();
    var _Qty = parseInt($('#qty').val());

    if (!_variantID) {
      _variantID = $('#one_variant').val();
    }

    $.ajax({
      type: "POST",
      url: '/cart/add.js',
      data: {
        id: _variantID,
        quantity: _Qty
      },
      dataType: "json",
      success: function(res) {
        window.location = '/checkout';
      },
      error: function(err) {
        MrWeb.onError(err);
      }
    });
  });
});



	$('.button-hethong').click(function() {
		$('.hethong-popup').addClass('active'); 
	$('.opacity_menu').addClass('current'); 
	}); 
	$('.voucher-product .voucher').click(function(){
		$('.section_coupon_pro').addClass('active');
		$('.backdrop__body-backdrop___1rvky').addClass('active');
	});
	function activeTab(obj){
		$('.product-tab .tabs-title > li').removeClass('active');
		$(obj).addClass('active');
		var id = $(obj).attr('data-tab');
		$('.tab-content').removeClass('active');
		$(id).addClass('active');
	}
	$('.button-thongso').click(function() {
		$('.thong-so-popup, .opacity_menu').addClass('active'); 

	}); 
	$('.product-tab .tabs-title>li').click(function(){
		activeTab(this);
		return false;
	});
	var swiperflash = new Swiper('.product1-swiper', {
		slidesPerView: 3,
		loop: false,
		grabCursor: true,
		roundLengths: true,
		slideToClickedSlide: false,
		spaceBetween: 20,
		autoplay: false,
		navigation: {
			nextEl: '.product1-swiper .swiper-button-next',
			prevEl: '.product1-swiper .swiper-button-prev',
		},
		breakpoints: {
			300: {
				slidesPerView: 2,
				spaceBetween: 15,
			},
			450: {
				slidesPerView: 2,
			},
			640: {
				slidesPerView: 2,
				spaceBetween: 20
			},
			767: {
				slidesPerView: 3,
				spaceBetween: 20
			},
			991: {
				slidesPerView: 2,
				spaceBetween: 20
			},
			1200: {
				slidesPerView: 1,
				spaceBetween: 20
			}
		}
	});

	var variantsize = false;
	var ww = $(window).width();

	var selectCallback = function(variant, selector) {
		if (variant) {
			var form = jQuery('#' + selector.domIdPrefix).closest('form');
			for (var i=0,length=variant.options.length; i<length; i++) {
				var radioButton = form.find('.swatch[data-option-index="' + i + '"] :radio[value="' + variant.options[i] +'"]');
				if (radioButton.size()) {
					radioButton.get(0).checked = true;
				}
			}
		}
		var addToCart = jQuery('.form-product .btn-cart'),
			buyNow = jQuery('.form-product .btn-buyNow'),
			FastAddToCart = jQuery('.form-product .btn-cart.fast'),
			form = jQuery('.form-product .form-group'),
			productPrice = jQuery('.details-pro .special-price .product-price'),
			qty = jQuery('.inventory_quantity .a-stock'),
			comparePrice = jQuery('.details-pro .old-price .product-price-old'),
			comparePriceText = jQuery('.details-pro .old-price'),
			savePrice = jQuery('.details-pro .save-price .product-price-save'),
			savePriceText = jQuery('.details-pro .save-price'),
			qtyBtn = jQuery('.form-product .form-group .custom-btn-number'),
			BtnSold = jQuery('.form-product .form-group .btn-mua'),
			product_sku = jQuery('.sku-product .variant-sku');
		if (variant && variant.sku != "" && variant.sku != null) {
			product_sku.html(variant.sku);
		} else {
			product_sku.html('Đang cập nhật');
		}
		FastAddToCart.addClass('d-none');
		if (variant && variant.available) {
			if(variant.inventory_management == "mrweb"){
				if (variant.inventory_quantity != 0) {
					qty.html('<span class="a-stock">Còn hàng</span>');
				} else if (variant.inventory_quantity == ''){
					if (variant.inventory_policy == "continue"){
						qty.html('<span class="a-stock">Còn hàng</span>');
					} else {
						qty.html('<span class="a-stock a-stock-out">Hết hàng</span>');
					}
				}
			}else{
				qty.html('<span class="a-stock">Còn hàng</span>');
			}
			FastAddToCart.removeClass('d-none');
			addToCart.html('<span class="txt-main text_1">Thêm vào giỏ</span>').removeAttr('disabled').removeClass('btn-soldout');	
			buyNow.removeClass('d-none');
			BtnSold.removeClass('btnsold');
			qtyBtn.removeClass('d-none');
			if(variant.price == 0){
				console.log(1);
				productPrice.html('Liên hệ');
				comparePrice.hide();
				savePrice.hide();
				comparePriceText.hide();
				savePriceText.hide();
				form.addClass('d-none');
			}else{
				form.removeClass('d-none');
				productPrice.html(MrWeb.formatMoney(variant.price, "{{amount}}₫"));
													 if ( variant.compare_at_price > variant.price ) {
								  comparePrice.html(MrWeb.formatMoney(variant.compare_at_price, "{{amount}}₫")).show();
								  savePrice.html(MrWeb.formatMoney(variant.compare_at_price - variant.price, "{{amount}}₫")).show();
								  comparePriceText.show();
				savePriceText.show();
			} else {
				comparePrice.hide();   
				savePrice.hide();
				comparePriceText.hide();
				savePriceText.hide();
			}       										
		}
	} else {	
		qty.html('<span class="a-stock a-stock-out">Hết hàng</span>');
		FastAddToCart.addClass('d-none');
		addToCart.html('<span class="txt-main-hh">Hết hàng</span>').attr('disabled', 'disabled').addClass('btn-soldout');
		buyNow.addClass('d-none');
		BtnSold.addClass('btnsold');
		qtyBtn.addClass('d-none');
		if(variant){
			if(variant.price != 0){
				form.removeClass('d-none');
				productPrice.html(MrWeb.formatMoney(variant.price, "{{amount}}₫"));
													 if ( variant.compare_at_price > variant.price ) {
								  FastAddToCart.addClass('d-none');
				addToCart.html('<span class="txt-main-hh">Hết hàng</span>').attr('disabled', 'disabled').addClass('btn-soldout');
				buyNow.addClass('d-none');
				comparePrice.html(MrWeb.formatMoney(variant.compare_at_price, "{{amount}}₫")).show();
													 savePrice.html(MrWeb.formatMoney(variant.compare_at_price - variant.price, "{{amount}}₫")).show();
													 comparePriceText.show();
								  savePriceText.show();
			} else {
				comparePrice.hide();  
				savePrice.hide();
				comparePriceText.hide();
				savePriceText.hide();
				FastAddToCart.addClass('d-none');
				addToCart.html('<span class="txt-main-hh">Hết hàng</span>').attr('disabled', 'disabled').addClass('btn-soldout');
			}     
		}else{
			productPrice.html('Liên hệ');
			comparePrice.hide();
			savePrice.hide();
			comparePriceText.hide();
			savePriceText.hide();
			form.addClass('d-none');
			buyNow.addClass('d-none');
		}
	}else{
		productPrice.html('Liên hệ');
		comparePrice.hide();
		savePrice.hide();
		comparePriceText.hide();
		savePriceText.hide();
		form.addClass('d-none');
	}
	}
	/*begin variant image*/
	if (variant && variant.featured_image) {  
		var originalImage = jQuery(".gallery-thumbs img");
		var stickoriginalImage = jQuery(".nd-product-news img");
		var newImage = variant.featured_image;
		var element = originalImage[0];
		MrWeb.Image.switchImage(newImage, element, function (newImageSizedSrc, newImage, element) {
			$('.gallery-thumbs .swiper-slide').each(function(){
				var $this = $(this);
				var imgThis = $this.find('img').attr('data-image');
				if(newImageSizedSrc.split("?")[0] == imgThis.split("?")[0]){
					var pst = $this.attr('data-hash');
					galleryTop.slideTo(pst, 1000,false);
				}
				jQuery(stickoriginalImage).attr('src', newImageSizedSrc);
			});
		});
	}
	/*end of variant image*/
	};
	jQuery(function($) {
		
	new MrWeb.OptionSelectors('product-selectors', {
		product: {"available":true,"compare_at_price_max":0.0,"compare_at_price_min":0.0,"compare_at_price_varies":false,"compare_at_price":0.0,"content":null,"description":"<p style=\"box-sizing:border-box; font-family:Poppins, sans-serif; padding:0px; white-space:pre-line; -webkit-font-smoothing:antialiased; line-height:1.38; text-align:justify; color:#000000; font-size:14px; font-style:normal; font-variant-ligatures:normal; font-weight:400; background-color:#ffffff; text-decoration-thickness:initial; text-decoration-style:initial; text-decoration-color:initial; margin-top:16px; margin-bottom:16px\"><span style=\"font-size:11pt; font-variant-alternates:normal; font-variant-east-asian:normal; font-variant-numeric:normal; white-space-collapse:preserve\"><span style=\"box-sizing:border-box\"><span style=\"font-family:Arial\"><span style=\"-webkit-font-smoothing:antialiased\"><span style=\"color:#000000\"><strong style=\"font-weight:700\"><em style=\"font-style:italic\">- Công dụng chính:</em></strong></span></span></span></span></span><span style=\"font-size:11pt; font-variant-alternates:normal; font-variant-east-asian:normal; font-variant-numeric:normal; white-space-collapse:preserve\"><span style=\"box-sizing:border-box\"><span style=\"font-family:Arial\"><span style=\"-webkit-font-smoothing:antialiased\"><span style=\"color:#000000\"><em style=\"font-style:italic\"> Má hồng Dear Dahlia cho màu sắc tự nhiên, lãng mạn với công thức phấn siêu mịn, dễ tán, lâu trôi.</em></span></span></span></span></span></p><p style=\"box-sizing:border-box; font-family:Poppins, sans-serif; padding:0px; white-space:pre-line; -webkit-font-smoothing:antialiased; line-height:1.38; text-align:justify; color:#000000; font-size:14px; font-style:normal; font-variant-ligatures:normal; font-weight:400; background-color:#ffffff; text-decoration-thickness:initial; text-decoration-style:initial; text-decoration-color:initial; margin-top:16px; margin-bottom:16px\"><span style=\"font-size:11pt; font-variant-alternates:normal; font-variant-east-asian:normal; font-variant-numeric:normal; white-space-collapse:preserve\"><span style=\"box-sizing:border-box\"><span style=\"font-family:Arial\"><span style=\"-webkit-font-smoothing:antialiased\"><span style=\"color:#000000\"><strong style=\"font-weight:700\"><em style=\"font-style:italic\">- Hiệu ứng</em></strong></span></span></span></span></span><span style=\"font-size:11pt; font-variant-alternates:normal; font-variant-east-asian:normal; font-variant-numeric:normal; white-space-collapse:preserve\"><span style=\"box-sizing:border-box\"><span style=\"font-family:Arial\"><span style=\"-webkit-font-smoothing:antialiased\"><span style=\"color:#000000\"><em style=\"font-style:italic\">: Tự nhiên</em></span></span></span></span></span></p><img style=\"box-sizing:border-box; font-family:Poppins, sans-serif; vertical-align:middle; border-style:none; padding:0px; display:block; max-width:100%; -webkit-font-smoothing:antialiased; color:#000000; text-align:justify; font-size:14px; font-style:normal; font-variant-ligatures:normal; font-weight:400; white-space:normal; background-color:#ffffff; text-decoration-thickness:initial; text-decoration-style:initial; text-decoration-color:initial\" src=\"/images/fe5da91a-c08c-4cbe-8c37-64e132026293.webp\"><img style=\"box-sizing:border-box; font-family:Poppins, sans-serif; vertical-align:middle; border-style:none; padding:0px; display:block; max-width:100%; -webkit-font-smoothing:antialiased; color:#000000; text-align:justify; font-size:14px; font-style:normal; font-variant-ligatures:normal; font-weight:400; white-space:normal; background-color:#ffffff; text-decoration-thickness:initial; text-decoration-style:initial; text-decoration-color:initial\" src=\"/images/9b0ce01a-bd4c-4b7f-9f5e-f44fdc272874.webp\"><img style=\"box-sizing:border-box; font-family:Poppins, sans-serif; vertical-align:middle; border-style:none; padding:0px; display:block; max-width:100%; -webkit-font-smoothing:antialiased; color:#000000; text-align:justify; font-size:14px; font-style:normal; font-variant-ligatures:normal; font-weight:400; white-space:normal; background-color:#ffffff; text-decoration-thickness:initial; text-decoration-style:initial; text-decoration-color:initial\" src=\"/images/d51c38e9-a73e-497e-91b1-6169df8b3869.webp\"><img style=\"box-sizing:border-box; font-family:Poppins, sans-serif; vertical-align:middle; border-style:none; padding:0px; display:block; max-width:100%; -webkit-font-smoothing:antialiased; color:#000000; text-align:justify; font-size:14px; font-style:normal; font-variant-ligatures:normal; font-weight:400; white-space:normal; background-color:#ffffff; text-decoration-thickness:initial; text-decoration-style:initial; text-decoration-color:initial\" src=\"/images/f8aa1da0-8d10-4ba8-82cb-427a1b739435.webp\"><img style=\"box-sizing:border-box; font-family:Poppins, sans-serif; vertical-align:middle; border-style:none; padding:0px; display:block; max-width:100%; -webkit-font-smoothing:antialiased; color:#000000; text-align:justify; font-size:14px; font-style:normal; font-variant-ligatures:normal; font-weight:400; white-space:normal; background-color:#ffffff; text-decoration-thickness:initial; text-decoration-style:initial; text-decoration-color:initial\" src=\"/images/c1184106-89ad-438a-a6e7-4f6ae4933f7d.webp\"><p style=\"box-sizing:border-box; font-family:Poppins, sans-serif; padding:0px; white-space:pre-line; -webkit-font-smoothing:antialiased; line-height:1.38; text-align:justify; color:#000000; font-size:14px; font-style:normal; font-variant-ligatures:normal; font-weight:400; background-color:#ffffff; text-decoration-thickness:initial; text-decoration-style:initial; text-decoration-color:initial; margin-top:16px; margin-bottom:16px\"><span style=\"font-size:11pt; font-variant-alternates:normal; font-variant-east-asian:normal; font-variant-numeric:normal; white-space-collapse:preserve\"><span style=\"box-sizing:border-box\"><span style=\"font-family:Arial\"><span style=\"-webkit-font-smoothing:antialiased\"><span style=\"color:#000000\">Blooming Edition Petal Drop Liquid Blush là dòng má hồng dạng nước phiên bản giới hạn, sử dụng công nghệ chuyển màu với hiệu ứng căng mướt giúp tạo màu sắc tự nhiên, rạng rỡ đặc biệt khi đi nắng</span></span></span></span></span></p><h2 id=\"true\" style=\"box-sizing:border-box; font-family:Poppins, sans-serif; color:#000000; font-weight:600; font-size:30px; padding:0px; -webkit-font-smoothing:antialiased; line-height:1.35; text-align:justify; font-style:normal; font-variant-ligatures:normal; white-space:normal; background-color:#ffffff; text-decoration-thickness:initial; text-decoration-style:initial; text-decoration-color:initial; margin-top:17px\">Thành phần dưỡng trong má hồng dạng nước Dear Dahlia</h2><p style=\"box-sizing:border-box; font-family:Poppins, sans-serif; padding:0px; white-space:pre-line; -webkit-font-smoothing:antialiased; line-height:1.38; text-align:justify; color:#000000; font-size:14px; font-style:normal; font-variant-ligatures:normal; font-weight:400; background-color:#ffffff; text-decoration-thickness:initial; text-decoration-style:initial; text-decoration-color:initial; margin-top:16px; margin-bottom:16px\"><span style=\"font-size:11pt; font-variant-alternates:normal; font-variant-east-asian:normal; font-variant-numeric:normal; white-space-collapse:preserve\"><span style=\"box-sizing:border-box\"><span style=\"font-family:Arial\"><span style=\"-webkit-font-smoothing:antialiased\"><span style=\"color:#000000\">- Được chiết xuất từ ​​hoa Dahlia Variabilis, có đặc tính dưỡng da đã được chứng minh là giúp bảo vệ da và mang lại lợi ích lâu dài để thúc đẩy làn da trông khỏe mạnh.</span></span></span></span></span></p><p style=\"box-sizing:border-box; font-family:Poppins, sans-serif; padding:0px; white-space:pre-line; -webkit-font-smoothing:antialiased; line-height:1.38; text-align:justify; color:#000000; font-size:14px; font-style:normal; font-variant-ligatures:normal; font-weight:400; background-color:#ffffff; text-decoration-thickness:initial; text-decoration-style:initial; text-decoration-color:initial; margin-top:16px; margin-bottom:16px\"><span style=\"font-size:11pt; font-variant-alternates:normal; font-variant-east-asian:normal; font-variant-numeric:normal; white-space-collapse:preserve\"><span style=\"box-sizing:border-box\"><span style=\"font-family:Arial\"><span style=\"-webkit-font-smoothing:antialiased\"><span style=\"color:#000000\">- Phức hợp tinh dầu từ Argan, hạnh nhân ngọt, bơ hạt mỡ và bơ cacao: nguồn dưỡng chất giàu ẩm, giúp phục hồi và bổ sung độ ẩm cho da, cải thiện sắc diện da</span></span></span></span></span></p><img style=\"box-sizing:border-box; font-family:Poppins, sans-serif; vertical-align:middle; border-style:none; padding:0px; display:block; max-width:100%; -webkit-font-smoothing:antialiased; color:#000000; text-align:justify; font-size:14px; font-style:normal; font-variant-ligatures:normal; font-weight:400; white-space:normal; background-color:#ffffff; text-decoration-thickness:initial; text-decoration-style:initial; text-decoration-color:initial\" src=\"/images/a18b6a2c-8ab2-4e7c-ab92-0b6ff1e192d1.webp\"><h2 id=\"true\" style=\"box-sizing:border-box; font-family:Poppins, sans-serif; color:#000000; font-weight:600; font-size:30px; padding:0px; -webkit-font-smoothing:antialiased; line-height:1.35; text-align:justify; font-style:normal; font-variant-ligatures:normal; white-space:normal; background-color:#ffffff; text-decoration-thickness:initial; text-decoration-style:initial; text-decoration-color:initial\"><br style=\"box-sizing:border-box; font-family:SVNMont, sans-serif; -webkit-font-smoothing:antialiased\">Điểm nổi bật của má hồng Blooming Edition Petal Drop Liquid Blush</h2><p style=\"box-sizing:border-box; font-family:Poppins, sans-serif; padding:0px; white-space:pre-line; -webkit-font-smoothing:antialiased; line-height:1.38; text-align:justify; color:#000000; font-size:14px; font-style:normal; font-variant-ligatures:normal; font-weight:400; background-color:#ffffff; text-decoration-thickness:initial; text-decoration-style:initial; text-decoration-color:initial; margin-top:16px; margin-bottom:16px\"><span style=\"font-size:11pt; font-variant-alternates:normal; font-variant-east-asian:normal; font-variant-numeric:normal; white-space-collapse:preserve\"><span style=\"box-sizing:border-box\"><span style=\"font-family:Arial\"><span style=\"-webkit-font-smoothing:antialiased\"><span style=\"color:#000000\">- Petal Drop Liquid Blush sở hữu công thức dạng nước, có tông màu tự nhiên, rạng rỡ khi lên da nhờ công thức in tiệp và chuyển đổi màu sắc tùy vào nhiệt độ da.</span></span></span></span></span></p><p style=\"box-sizing:border-box; font-family:Poppins, sans-serif; padding:0px; white-space:pre-line; -webkit-font-smoothing:antialiased; line-height:1.38; text-align:justify; color:#000000; font-size:14px; font-style:normal; font-variant-ligatures:normal; font-weight:400; background-color:#ffffff; text-decoration-thickness:initial; text-decoration-style:initial; text-decoration-color:initial; margin-top:16px; margin-bottom:16px\"><span style=\"font-size:11pt; font-variant-alternates:normal; font-variant-east-asian:normal; font-variant-numeric:normal; white-space-collapse:preserve\"><span style=\"box-sizing:border-box\"><span style=\"font-family:Arial\"><span style=\"-webkit-font-smoothing:antialiased\"><span style=\"color:#000000\">- Công thức bột phấn dạng cầu có kích thước đa dạng, dễ dàng tiệp mịn vào da, lại tạo ánh nhìn da căng mướt khi có ánh nắng chiếu vào</span></span></span></span></span></p><p style=\"box-sizing:border-box; font-family:Poppins, sans-serif; padding:0px; white-space:pre-line; -webkit-font-smoothing:antialiased; line-height:1.38; text-align:justify; color:#000000; font-size:14px; font-style:normal; font-variant-ligatures:normal; font-weight:400; background-color:#ffffff; text-decoration-thickness:initial; text-decoration-style:initial; text-decoration-color:initial; margin-top:16px; margin-bottom:16px\"><span style=\"font-size:11pt; font-variant-alternates:normal; font-variant-east-asian:normal; font-variant-numeric:normal; white-space-collapse:preserve\"><span style=\"box-sizing:border-box\"><span style=\"font-family:Arial\"><span style=\"-webkit-font-smoothing:antialiased\"><span style=\"color:#000000\">- Cho khả năng lên màu rạng rỡ, tự nhiên và lâu trôi</span></span></span></span></span></p><p style=\"box-sizing:border-box; font-family:Poppins, sans-serif; padding:0px; white-space:pre-line; -webkit-font-smoothing:antialiased; line-height:1.38; text-align:justify; color:#000000; font-size:14px; font-style:normal; font-variant-ligatures:normal; font-weight:400; background-color:#ffffff; text-decoration-thickness:initial; text-decoration-style:initial; text-decoration-color:initial; margin-top:16px; margin-bottom:16px\"><span style=\"font-size:11pt; font-variant-alternates:normal; font-variant-east-asian:normal; font-variant-numeric:normal; white-space-collapse:preserve\"><span style=\"box-sizing:border-box\"><span style=\"font-family:Arial\"><span style=\"-webkit-font-smoothing:antialiased\"><span style=\"color:#000000\">- Chứa các thành phần dưỡng ẩm tự nhiên giúp bổ sung độ ẩm cho da vùng má, góp phần giúp má hồng được tệp mịn không vón cục</span></span></span></span></span></p><p style=\"box-sizing:border-box; font-family:Poppins, sans-serif; padding:0px; white-space:pre-line; -webkit-font-smoothing:antialiased; line-height:1.38; text-align:justify; color:#000000; font-size:14px; font-style:normal; font-variant-ligatures:normal; font-weight:400; background-color:#ffffff; text-decoration-thickness:initial; text-decoration-style:initial; text-decoration-color:initial; margin-top:16px; margin-bottom:16px\"><span style=\"font-size:11pt; font-variant-alternates:normal; font-variant-east-asian:normal; font-variant-numeric:normal; white-space-collapse:preserve\"><span style=\"box-sizing:border-box\"><span style=\"font-family:Arial\"><span style=\"-webkit-font-smoothing:antialiased\"><span style=\"color:#000000\">- Kết cấu dạng nước-serum dễ tán, giữ màu lâu trôi</span></span></span></span></span></p><p style=\"box-sizing:border-box; font-family:Poppins, sans-serif; padding:0px; white-space:pre-line; -webkit-font-smoothing:antialiased; line-height:1.38; text-align:justify; color:#000000; font-size:14px; font-style:normal; font-variant-ligatures:normal; font-weight:400; background-color:#ffffff; text-decoration-thickness:initial; text-decoration-style:initial; text-decoration-color:initial; margin-top:16px; margin-bottom:16px\"><span style=\"font-size:11pt; font-variant-alternates:normal; font-variant-east-asian:normal; font-variant-numeric:normal; white-space-collapse:preserve\"><span style=\"box-sizing:border-box\"><span style=\"font-family:Arial\"><span style=\"-webkit-font-smoothing:antialiased\"><span style=\"color:#000000\">- Phấn má hồng Dear Dahlia tạo hiệu ứng đôi má rạng rỡ, xinh đẹp như nàng thơ</span></span></span></span></span></p><h2 id=\"true\" style=\"box-sizing:border-box; font-family:Poppins, sans-serif; color:#000000; font-weight:600; font-size:30px; padding:0px; -webkit-font-smoothing:antialiased; line-height:1.35; text-align:justify; font-style:normal; font-variant-ligatures:normal; white-space:normal; background-color:#ffffff; text-decoration-thickness:initial; text-decoration-style:initial; text-decoration-color:initial; margin-top:17px\">Bảng màu má hồng Dear Dahlia&nbsp;</h2><div id=\"true\" style=\"box-sizing:border-box; font-family:Poppins, sans-serif; -webkit-font-smoothing:antialiased; padding:10px; text-align:justify; color:#000000; font-size:14px; font-style:normal; font-variant-ligatures:normal; font-weight:400; white-space:normal; background-color:#ffffff; text-decoration-thickness:initial; text-decoration-style:initial; text-decoration-color:initial\"><p style=\"box-sizing:border-box; font-family:SVNMont, sans-serif; padding:0pt 0pt 12pt; white-space-collapse:preserve-breaks; -webkit-font-smoothing:antialiased; line-height:2.16; margin-top:16px\"><span style=\"box-sizing:border-box\"><span style=\"font-family:SVNMont,sans-serif\"><span style=\"-webkit-font-smoothing:antialiased\"><span style=\"font-size:11pt; font-variant-alternates:normal; font-variant-east-asian:normal; font-variant-numeric:normal; font-variant-position:normal; white-space-collapse:preserve\"><span style=\"box-sizing:border-box\"><span style=\"font-family:Arial,sans-serif\"><span style=\"-webkit-font-smoothing:antialiased\"><span style=\"color:#000000\">Breezy: cam san hô nhạt</span></span></span></span></span></span></span></span></p><p style=\"box-sizing:border-box; font-family:SVNMont, sans-serif; padding:0pt 0pt 12pt; white-space-collapse:preserve-breaks; -webkit-font-smoothing:antialiased; line-height:2.16\"><span style=\"box-sizing:border-box\"><span style=\"font-size:11pt; font-variant-alternates:normal; font-variant-east-asian:normal; font-variant-numeric:normal; font-variant-position:normal; white-space-collapse:preserve\"><span style=\"box-sizing:border-box\"><span style=\"font-family:Arial,sans-serif\"><span style=\"-webkit-font-smoothing:antialiased\"><span style=\"color:#000000\">Purity: hồng tím nhạt</span></span></span></span></span></span></p><p style=\"box-sizing:border-box; font-family:SVNMont, sans-serif; padding:0pt 0pt 12pt; white-space-collapse:preserve-breaks; -webkit-font-smoothing:antialiased; line-height:2.16\"><span style=\"box-sizing:border-box\"><span style=\"font-size:11pt; font-variant-alternates:normal; font-variant-east-asian:normal; font-variant-numeric:normal; font-variant-position:normal; white-space-collapse:preserve\"><span style=\"box-sizing:border-box\"><span style=\"font-family:Arial,sans-serif\"><span style=\"-webkit-font-smoothing:antialiased\"><span style=\"color:#000000\">Delight: tím sáng</span></span></span></span></span></span></p><p style=\"box-sizing:border-box; font-family:SVNMont, sans-serif; padding:0pt 0pt 12pt; white-space-collapse:preserve-breaks; -webkit-font-smoothing:antialiased; line-height:2.16\"><span style=\"box-sizing:border-box\"><span style=\"font-size:11pt; font-variant-alternates:normal; font-variant-east-asian:normal; font-variant-numeric:normal; font-variant-position:normal; white-space-collapse:preserve\"><span style=\"box-sizing:border-box\"><span style=\"font-family:Arial,sans-serif\"><span style=\"-webkit-font-smoothing:antialiased\"><span style=\"color:#000000\">Barely: hồng đất</span></span></span></span></span></span></p><p style=\"box-sizing:border-box; font-family:SVNMont, sans-serif; padding:0pt 0pt 12pt; white-space-collapse:preserve-breaks; -webkit-font-smoothing:antialiased; line-height:2.16\"><span style=\"box-sizing:border-box\"><span style=\"font-size:11pt; font-variant-alternates:normal; font-variant-east-asian:normal; font-variant-numeric:normal; font-variant-position:normal; white-space-collapse:preserve\"><span style=\"box-sizing:border-box\"><span style=\"font-family:Arial,sans-serif\"><span style=\"-webkit-font-smoothing:antialiased\"><span style=\"color:#000000\">Dreamy: Cam hồng nhạt</span></span></span></span></span></span></p><p style=\"box-sizing:border-box; font-family:SVNMont, sans-serif; padding:0pt 0pt 12pt; white-space-collapse:preserve-breaks; -webkit-font-smoothing:antialiased; line-height:2.16\"><span style=\"box-sizing:border-box\"><span style=\"font-size:11pt; font-variant-alternates:normal; font-variant-east-asian:normal; font-variant-numeric:normal; font-variant-position:normal; white-space-collapse:preserve\"><span style=\"box-sizing:border-box\"><span style=\"font-family:Arial,sans-serif\"><span style=\"-webkit-font-smoothing:antialiased\"><span style=\"color:#000000\">Moody: hồng tím đất</span></span></span></span></span></span></p><p style=\"box-sizing:border-box; font-family:SVNMont, sans-serif; padding:0pt 0pt 12pt; white-space-collapse:preserve-breaks; -webkit-font-smoothing:antialiased; line-height:2.16\"><span style=\"box-sizing:border-box\"><span style=\"font-size:11pt; font-variant-alternates:normal; font-variant-east-asian:normal; font-variant-numeric:normal; font-variant-position:normal; white-space-collapse:preserve\"><span style=\"box-sizing:border-box\"><span style=\"font-family:Arial,sans-serif\"><span style=\"-webkit-font-smoothing:antialiased\"><span style=\"color:#000000\">Glory: nâu đất</span></span></span></span></span></span></p><p style=\"box-sizing:border-box; font-family:SVNMont, sans-serif; padding:0px; white-space-collapse:preserve-breaks; -webkit-font-smoothing:antialiased; line-height:2.16; margin-bottom:16px\"><span style=\"box-sizing:border-box\"><span style=\"font-size:11pt; font-variant-alternates:normal; font-variant-east-asian:normal; font-variant-numeric:normal; font-variant-position:normal; white-space-collapse:preserve\"><span style=\"box-sizing:border-box\"><span style=\"font-family:Arial,sans-serif\"><span style=\"-webkit-font-smoothing:antialiased\"><span style=\"color:#000000\">Wavy: đỏ táo Softie: tím nude Hazy: tím mận Flesh: cam đào</span></span></span></span></span></span></p></div><h2 id=\"true\" style=\"box-sizing:border-box; font-family:Poppins, sans-serif; color:#000000; font-weight:600; font-size:30px; padding:0px; -webkit-font-smoothing:antialiased; line-height:1.35; text-align:justify; font-style:normal; font-variant-ligatures:normal; white-space:normal; background-color:#ffffff; text-decoration-thickness:initial; text-decoration-style:initial; text-decoration-color:initial; margin-top:17px\">Hướng dẫn sử dụng</h2><p style=\"box-sizing:border-box; font-family:Poppins, sans-serif; padding:0px; white-space:pre-line; -webkit-font-smoothing:antialiased; line-height:1.38; text-align:justify; color:#000000; font-size:14px; font-style:normal; font-variant-ligatures:normal; font-weight:400; background-color:#ffffff; text-decoration-thickness:initial; text-decoration-style:initial; text-decoration-color:initial; margin-top:16px; margin-bottom:16px\"><span style=\"font-size:11pt; font-variant-alternates:normal; font-variant-east-asian:normal; font-variant-numeric:normal; white-space-collapse:preserve\"><span style=\"box-sizing:border-box\"><span style=\"font-family:Arial\"><span style=\"-webkit-font-smoothing:antialiased\"><span style=\"color:#000000\">- Thoa một lượng phấn má hồng lên phần gò má.</span></span></span></span></span></p><p style=\"box-sizing:border-box; font-family:Poppins, sans-serif; padding:0px; white-space:pre-line; -webkit-font-smoothing:antialiased; line-height:1.38; text-align:justify; color:#000000; font-size:14px; font-style:normal; font-variant-ligatures:normal; font-weight:400; background-color:#ffffff; text-decoration-thickness:initial; text-decoration-style:initial; text-decoration-color:initial; margin-top:16px; margin-bottom:16px\"><span style=\"font-size:11pt; font-variant-alternates:normal; font-variant-east-asian:normal; font-variant-numeric:normal; white-space-collapse:preserve\"><span style=\"box-sizing:border-box\"><span style=\"font-family:Arial\"><span style=\"-webkit-font-smoothing:antialiased\"><span style=\"color:#000000\">- Dùng bông trang điểm hoặc cọ tán đều để màu tệp vào da tạo hiệu ứng tự nhiên.</span></span></span></span></span></p>","featured_image":"/assets/cdn.hstatic.net/products/200001097946/8e4c712d-bbc8-44f8-bc4e-bd45eeca_1b1f618321fd433898e3b077cf3c1699.webp","handle":"blooming-edition-ma-hong-dang-nuoc-dear-dahlia-petal-drop-liquid-blush-4g","id":1072344602,"images":["/assets/cdn.hstatic.net/products/200001097946/8e4c712d-bbc8-44f8-bc4e-bd45eeca_1b1f618321fd433898e3b077cf3c1699.webp","/assets/cdn.hstatic.net/products/200001097946/fdec1b01-5d16-4bbc-8c2f-df6d6a2a_b9357630e3994c1789b93f2a1db06424.webp","/assets/cdn.hstatic.net/products/200001097946/256e4fa3-3425-4bce-93c0-ae2ff990_b99e33064c9b4afda036b05f697a5c73.webp","/assets/cdn.hstatic.net/products/200001097946/18aa10c8-5bbe-4f71-954e-1229301a_d3187839571b43849b4422817b256c10.webp","/assets/cdn.hstatic.net/products/200001097946/2c782817-7dc6-4d55-a215-24bb5060_fe56cd1d6f694ea0a7851ea57c6fa706.webp","/assets/cdn.hstatic.net/products/200001097946/891fbd1b-a724-4160-b35d-c35b76d2_1336f6b82d634669a33d33f1464e6e68.webp","/assets/cdn.hstatic.net/products/200001097946/c5713504-a205-4069-8748-f2a5e1be_26c604731ab443068d6f7a4eb554103e.webp","/assets/cdn.hstatic.net/products/200001097946/e002e13d-fc5e-4824-978e-8d95a946_4934317a2c144780a6893232c189502c.webp","/assets/cdn.hstatic.net/products/200001097946/dde91d80-0b4b-4e57-a6e1-1b1d5d47_c80387e031884ac38806613cf4b12f3c.webp"],"options":["Màu sắc"],"price":76900000.0,"price_max":76900000.0,"price_min":76900000.0,"price_varies":false,"tags":["khung1"],"template_suffix":null,"title":"[Blooming Edition] Má Hồng Dạng Nước Dear Dahlia Petal Drop Liquid Blush 4g","type":"Trang điểm","url":"/products/blooming-edition-ma-hong-dang-nuoc-dear-dahlia-petal-drop-liquid-blush-4g","pagetitle":"[Blooming Edition] Má Hồng Dạng Nước Dear Dahlia Petal Drop Liquid Blu","metadescription":"- Công dụng chính: Má hồng Dear Dahlia cho màu sắc tự nhiên, lãng mạn với công thức phấn siêu mịn, dễ tán, lâu trôi.- Hiệu ứng: Tự nhiênBlooming Edition Petal Drop Liquid Blush là dòng má hồng dạng nước phiên bản giới hạn, sử dụng công nghệ chuyển màu với hiệu ứng căng mướt giúp tạo màu sắc tự nhiên, rạng rỡ đặc biệt k","variants":[{"id":1164001636,"barcode":null,"available":true,"price":76900000.0,"sku":null,"option1":"01 Breezy - cam san hô nhạt","option2":"","option3":"","options":["01 Breezy - cam san hô nhạt"],"inventory_quantity":1.0,"old_inventory_quantity":1.0,"title":"01 Breezy - cam san hô nhạt","weight":0.0,"compare_at_price":0.0,"inventory_management":null,"inventory_policy":"deny","selected":false,"url":null,"featured_image":{"id":1656065644,"created_at":"0001-01-01T00:00:00","position":3,"product_id":1072344602,"updated_at":"0001-01-01T00:00:00","src":"/assets/cdn.hstatic.net/products/200001097946/256e4fa3-3425-4bce-93c0-ae2ff990_b99e33064c9b4afda036b05f697a5c73.webp","variant_ids":[1164001636]}},{"id":1164001637,"barcode":null,"available":true,"price":76900000.0,"sku":null,"option1":"02 Purity - hồng tím nhạt","option2":"","option3":"","options":["02 Purity - hồng tím nhạt"],"inventory_quantity":1.0,"old_inventory_quantity":1.0,"title":"02 Purity - hồng tím nhạt","weight":0.0,"compare_at_price":0.0,"inventory_management":null,"inventory_policy":"deny","selected":false,"url":null,"featured_image":{"id":1656065646,"created_at":"0001-01-01T00:00:00","position":4,"product_id":1072344602,"updated_at":"0001-01-01T00:00:00","src":"/assets/cdn.hstatic.net/products/200001097946/18aa10c8-5bbe-4f71-954e-1229301a_d3187839571b43849b4422817b256c10.webp","variant_ids":[1164001637]}},{"id":1164001638,"barcode":null,"available":true,"price":76900000.0,"sku":null,"option1":"Barely - hồng đất","option2":"","option3":"","options":["Barely - hồng đất"],"inventory_quantity":1.0,"old_inventory_quantity":1.0,"title":"Barely - hồng đất","weight":0.0,"compare_at_price":0.0,"inventory_management":null,"inventory_policy":"deny","selected":false,"url":null,"featured_image":{"id":1656065647,"created_at":"0001-01-01T00:00:00","position":5,"product_id":1072344602,"updated_at":"0001-01-01T00:00:00","src":"/assets/cdn.hstatic.net/products/200001097946/2c782817-7dc6-4d55-a215-24bb5060_fe56cd1d6f694ea0a7851ea57c6fa706.webp","variant_ids":[1164001638]}},{"id":1164001639,"barcode":null,"available":true,"price":76900000.0,"sku":null,"option1":"Dreamy - Cam hồng nhạt","option2":"","option3":"","options":["Dreamy - Cam hồng nhạt"],"inventory_quantity":1.0,"old_inventory_quantity":1.0,"title":"Dreamy - Cam hồng nhạt","weight":0.0,"compare_at_price":0.0,"inventory_management":null,"inventory_policy":"deny","selected":false,"url":null,"featured_image":{"id":1656065648,"created_at":"0001-01-01T00:00:00","position":6,"product_id":1072344602,"updated_at":"0001-01-01T00:00:00","src":"/assets/cdn.hstatic.net/products/200001097946/891fbd1b-a724-4160-b35d-c35b76d2_1336f6b82d634669a33d33f1464e6e68.webp","variant_ids":[1164001639]}},{"id":1164001640,"barcode":null,"available":true,"price":76900000.0,"sku":null,"option1":"Moody - hồng tím đất","option2":"","option3":"","options":["Moody - hồng tím đất"],"inventory_quantity":1.0,"old_inventory_quantity":1.0,"title":"Moody - hồng tím đất","weight":0.0,"compare_at_price":0.0,"inventory_management":null,"inventory_policy":"deny","selected":false,"url":null,"featured_image":{"id":1656065649,"created_at":"0001-01-01T00:00:00","position":7,"product_id":1072344602,"updated_at":"0001-01-01T00:00:00","src":"/assets/cdn.hstatic.net/products/200001097946/c5713504-a205-4069-8748-f2a5e1be_26c604731ab443068d6f7a4eb554103e.webp","variant_ids":[1164001640]}},{"id":1164001641,"barcode":null,"available":true,"price":76900000.0,"sku":null,"option1":"Glory - nâu đất","option2":"","option3":"","options":["Glory - nâu đất"],"inventory_quantity":1.0,"old_inventory_quantity":1.0,"title":"Glory - nâu đất","weight":0.0,"compare_at_price":0.0,"inventory_management":null,"inventory_policy":"deny","selected":false,"url":null,"featured_image":{"id":1656065652,"created_at":"0001-01-01T00:00:00","position":8,"product_id":1072344602,"updated_at":"0001-01-01T00:00:00","src":"/assets/cdn.hstatic.net/products/200001097946/e002e13d-fc5e-4824-978e-8d95a946_4934317a2c144780a6893232c189502c.webp","variant_ids":[1164001641]}},{"id":1164001642,"barcode":null,"available":true,"price":76900000.0,"sku":null,"option1":"Wavy - đỏ táo","option2":"","option3":"","options":["Wavy - đỏ táo"],"inventory_quantity":1.0,"old_inventory_quantity":1.0,"title":"Wavy - đỏ táo","weight":0.0,"compare_at_price":0.0,"inventory_management":null,"inventory_policy":"deny","selected":false,"url":null,"featured_image":{"id":1656065651,"created_at":"0001-01-01T00:00:00","position":9,"product_id":1072344602,"updated_at":"0001-01-01T00:00:00","src":"/assets/cdn.hstatic.net/products/200001097946/dde91d80-0b4b-4e57-a6e1-1b1d5d47_c80387e031884ac38806613cf4b12f3c.webp","variant_ids":[1164001642]}}],"vendor":"DEAR DAHLIA","published_at":"2026-01-02T02:03:48.752Z","created_at":"2026-01-02T02:07:09.198Z","not_allow_promotion":false},
															onVariantSelected: selectCallback, 
															enableHistoryState: true
															});      
		
		// Add label if only one product option and it isn't 'Title'. Could be 'Size'.
		
		$('.selector-wrapper:eq(0)').prepend('<label>Màu sắc</label>');
											 
											 // Hide selectors if we only have 1 variant and its title contains 'Default'.
											  
		$('.selector-wrapper').css({
			'text-align':'left',
			'margin-bottom':'15px'
		});
	});

	jQuery('.swatch :radio').change(function() {
		var optionIndex = jQuery(this).closest('.swatch').attr('data-option-index');
		var optionValue = jQuery(this).val();
		jQuery(this)
			.closest('form')
			.find('.single-option-selector')
			.eq(optionIndex)
			.val(optionValue)
			.trigger('change');
		$(this).closest('.swatch').find('.header .value-roperties').html(optionValue);
	});

	setTimeout(function(){
		$('.swatch .swatch-element').each(function(){
			$(this).closest('.swatch').find('.header .value-roperties').html($(this).closest('.swatch').find('input:checked').val());
		});
	}, 500);
	setTimeout(function(){
		var ch = $('.product_getcontent').height(),
			smore = $('.show-more');
		console.log(ch);
		if(ch > 650) {
			$('.ba-text-fpt').addClass('has-height');
			smore.removeClass('d-none');
		}
	},200);
	$('.btn--view-more').on('click', function(e){
		e.preventDefault();
		var $this = $(this);
		$this.parents('.product_getcontent').toggleClass('expanded');
		$('html, body').animate({ scrollTop: $('.product_getcontent').offset().top - 110 }, 'slow');
		$(this).toggleClass('active');

	});




	var galleryThumbs = new Swiper('.gallery-thumbs', {
		spaceBetween: 5,
		slidesPerView: 10,
		lazy: false,
		hashNavigation: true,
		watchSlidesVisibility: true,
		watchSlidesProgress: true,
		loop: false, 
		loopAdditionalSlides: 0,
		breakpoints: {
			300: {
				slidesPerView: 4,
				spaceBetween: 10,
			},
			500: {
				slidesPerView: 4,
				spaceBetween: 10,
			},
			640: {
				slidesPerView: 5,
				spaceBetween: 10,
			},
			768: {
				slidesPerView: 5,
				spaceBetween: 10,
			},
			1024: {
				slidesPerView: 4,
				spaceBetween: 10,
			},
			1300: {
				slidesPerView: 4,
				spaceBetween: 10,
			},
		},

	});
	var galleryTop = new Swiper('.gallery-top', {
		spaceBetween: 0,
		lazy: true,
		hashNavigation: true,
		thumbs: {
			swiper: galleryThumbs
		},
		navigation: {
			nextEl: '.gallery-top .swiper-button-next',
			prevEl: '.gallery-top .swiper-button-prev',
		},
	});
	var swiper = new Swiper('.product-relate-swiper', {
		slidesPerColumnFill: 'row',
		direction: 'horizontal',
		slidesPerView: 4,
		spaceBetween: 20,
		slidesPerGroup: 1,
		slidesPerColumn: 1,
		navigation: {
			nextEl: '.product-lq .swiper-button-cus-next',
			prevEl: '.product-lq .swiper-button-cus-prev',
		},
		breakpoints: {
						300: {
							slidesPerView: 1.5,
							spaceBetween: 15,
						},
						450: {
							slidesPerView: 2,
						},
						640: {
							slidesPerView: 2,
							spaceBetween: 15
						},
						767: {
							slidesPerView: 3,
							spaceBetween: 15
						},
						991: {
							slidesPerView: 4,
							spaceBetween: 15
						},
						1200: {
							slidesPerView: 5,
							spaceBetween: 20
						}
					}
	});

	$(document).ready(function() {
   
		$("#lightgallery").lightGallery({
			thumbnail: false
		}); 

		$('.playVideo').on('click', function(e){
			var idVideo = $(this).attr('data-video');
			$('.popup-video').addClass('active');
			$('.popup-video .body-popup').html(`<iframe width="560" height="315" src="https://www.youtube.com/embed/` + idVideo + `" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>`)
		});
		$('.close-popup-video').on('click', function(e){
			$('.popup-video').removeClass('active');
			$('.popup-video .body-popup').html(' ');
		});
	});



