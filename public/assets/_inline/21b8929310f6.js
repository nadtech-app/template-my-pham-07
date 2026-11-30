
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
		product: {"available":true,"compare_at_price_max":0.0,"compare_at_price_min":0.0,"compare_at_price_varies":false,"compare_at_price":0.0,"content":null,"description":"<div id=\"true\" style=\"box-sizing:border-box; font-family:SVNMont, sans-serif; -webkit-font-smoothing:antialiased; padding:10px; color:#000000; font-size:14px; font-style:normal; font-variant-ligatures:normal; font-weight:400; text-align:left; white-space:normal; background-color:#ffffff; text-decoration-thickness:initial; text-decoration-style:initial; text-decoration-color:initial\"><p style=\"box-sizing:border-box; font-family:SVNMont, sans-serif; padding:0px; white-space-collapse:preserve-breaks; -webkit-font-smoothing:antialiased; line-height:1.38; text-align:justify; margin-top:16px; margin-bottom:16px\"><span style=\"box-sizing:border-box\"><span style=\"font-family:SVNMont,sans-serif\"><span style=\"-webkit-font-smoothing:antialiased\"><span style=\"font-size:11pt; font-variant-alternates:normal; font-variant-east-asian:normal; font-variant-numeric:normal; font-variant-position:normal; white-space-collapse:preserve\"><span style=\"box-sizing:border-box\"><span style=\"font-family:Arial,sans-serif\"><span style=\"-webkit-font-smoothing:antialiased\"><span style=\"color:#000000\"><strong style=\"font-weight:700\"><em style=\"font-style:italic\">Công dụng chính:</em></strong></span></span></span></span></span><span style=\"font-size:11pt; font-variant-alternates:normal; font-variant-east-asian:normal; font-variant-numeric:normal; font-variant-position:normal; white-space-collapse:preserve\"><span style=\"box-sizing:border-box\"><span style=\"font-family:Arial,sans-serif\"><span style=\"-webkit-font-smoothing:antialiased\"><span style=\"color:#000000\"><em style=\"font-style:italic\"> Son kem 3CE Hazy Lip Clay với chất son xốp mịn, cho đôi môi nổi bật và nhẹ nhàng, không lo trôi son ngay cả khi ăn uống.</em></span></span></span></span></span></span></span></span></p><p style=\"box-sizing:border-box; font-family:SVNMont, sans-serif; padding:0px; white-space-collapse:preserve-breaks; -webkit-font-smoothing:antialiased; line-height:1.38; text-align:justify; margin-top:16px; margin-bottom:16px\"><span style=\"box-sizing:border-box\"><span style=\"font-size:11pt; font-variant-alternates:normal; font-variant-east-asian:normal; font-variant-numeric:normal; font-variant-position:normal; white-space-collapse:preserve\"><span style=\"box-sizing:border-box\"><span style=\"font-family:Arial,sans-serif\"><span style=\"-webkit-font-smoothing:antialiased\"><span style=\"color:#000000\"><strong style=\"font-weight:700\"><em style=\"font-style:italic\">Hiệu ứng:</em></strong></span></span></span></span></span><span style=\"font-size:11pt; font-variant-alternates:normal; font-variant-east-asian:normal; font-variant-numeric:normal; font-variant-position:normal; white-space-collapse:preserve\"><span style=\"box-sizing:border-box\"><span style=\"font-family:Arial,sans-serif\"><span style=\"-webkit-font-smoothing:antialiased\"><span style=\"color:#000000\"><em style=\"font-style:italic\"> Lì, mờ</em></span></span></span></span></span></span></p><span style=\"box-sizing:border-box\"><img style=\"box-sizing:border-box; font-family:SVNMont, sans-serif; vertical-align:middle; border-style:none; padding:0px; display:block; max-width:100%; -webkit-font-smoothing:antialiased; color:black\" src=\"/images/31ec8cef-1507-40dd-a105-1065fdb38fcd.webp\"><img style=\"box-sizing:border-box; font-family:SVNMont, sans-serif; vertical-align:middle; border-style:none; padding:0px; display:block; max-width:100%; color:black; margin-top:20px; margin-bottom:20px\" src=\"/images/d5dd17c6-800c-4617-be09-9c34d5404053.webp\"></span><h2 id=\"true\" style=\"box-sizing:border-box; font-family:SVNMont, sans-serif; color:rgba(0, 0, 0, 0.85); font-weight:600; font-size:30px; padding:0px; line-height:1.35; -webkit-font-smoothing:antialiased; margin-bottom:7px\"><br style=\"box-sizing:border-box; font-family:SVNMont, sans-serif\"><span style=\"box-sizing:border-box\">Điểm nổi bật của son kem 3CE Hazy Lip Clay</span></h2><p style=\"box-sizing:border-box; font-family:SVNMont, sans-serif; padding:0px; white-space-collapse:preserve-breaks; -webkit-font-smoothing:antialiased; line-height:1.38; text-align:justify; margin-top:16px; margin-bottom:16px\"><span style=\"box-sizing:border-box\"><span style=\"font-size:11pt; font-variant-alternates:normal; font-variant-east-asian:normal; font-variant-numeric:normal; font-variant-position:normal; white-space-collapse:preserve\"><span style=\"box-sizing:border-box\"><span style=\"font-family:Arial,sans-serif\"><span style=\"-webkit-font-smoothing:antialiased\"><span style=\"color:#000000\">- Chất son kem 3CE xốp mịn, dàn trải mịn màng trên bờ môi, để lại hiệu ứng mờ xinh đẹp</span></span></span></span></span></span></p><p style=\"box-sizing:border-box; font-family:SVNMont, sans-serif; padding:0px; white-space-collapse:preserve-breaks; -webkit-font-smoothing:antialiased; line-height:1.38; text-align:justify; margin-top:16px; margin-bottom:16px\"><span style=\"box-sizing:border-box\"><span style=\"font-size:11pt; font-variant-alternates:normal; font-variant-east-asian:normal; font-variant-numeric:normal; font-variant-position:normal; white-space-collapse:preserve\"><span style=\"box-sizing:border-box\"><span style=\"font-family:Arial,sans-serif\"><span style=\"-webkit-font-smoothing:antialiased\"><span style=\"color:#000000\">- Khả năng bám màu lâu, lớp son base lưu giữ tốt kể cả khi bạn ăn uống</span></span></span></span></span></span></p><p style=\"box-sizing:border-box; font-family:SVNMont, sans-serif; padding:0px; white-space-collapse:preserve-breaks; -webkit-font-smoothing:antialiased; line-height:1.38; text-align:justify; margin-top:16px; margin-bottom:16px\"><span style=\"box-sizing:border-box\"><span style=\"font-size:11pt; font-variant-alternates:normal; font-variant-east-asian:normal; font-variant-numeric:normal; font-variant-position:normal; white-space-collapse:preserve\"><span style=\"box-sizing:border-box\"><span style=\"font-family:Arial,sans-serif\"><span style=\"-webkit-font-smoothing:antialiased\"><span style=\"color:#000000\">- Son môi không làm khô môi, với các thành phần dưỡng giúp môi khỏe và mềm mại hơn</span></span></span></span></span></span></p><p style=\"box-sizing:border-box; font-family:SVNMont, sans-serif; padding:0px; white-space-collapse:preserve-breaks; -webkit-font-smoothing:antialiased; line-height:1.38; text-align:justify; margin-top:16px; margin-bottom:16px\"><span style=\"box-sizing:border-box\"><span style=\"font-size:11pt; font-variant-alternates:normal; font-variant-east-asian:normal; font-variant-numeric:normal; font-variant-position:normal; white-space-collapse:preserve\"><span style=\"box-sizing:border-box\"><span style=\"font-family:Arial,sans-serif\"><span style=\"-webkit-font-smoothing:antialiased\"><span style=\"color:#000000\">- 3CE Hazy Lip Clay sở hữu bảng màu 10 sắc thái, phù hợp với nhiều phong cách và màu da khác nhau</span></span></span></span></span></span></p><span style=\"box-sizing:border-box\"><img style=\"box-sizing:border-box; font-family:SVNMont, sans-serif; vertical-align:middle; border-style:none; padding:0px; display:block; max-width:100%; -webkit-font-smoothing:antialiased; color:black; width:800px\" src=\"/images/c969edaa-c01e-46e6-807a-943c59152fd5.webp\"></span><h2 id=\"true\" style=\"box-sizing:border-box; font-family:SVNMont, sans-serif; color:rgba(0, 0, 0, 0.85); font-weight:600; font-size:30px; padding:0px; line-height:1.35; -webkit-font-smoothing:antialiased; margin-bottom:7px\"><br style=\"box-sizing:border-box; font-family:SVNMont, sans-serif\"><span style=\"box-sizing:border-box\">Bảng màu son Hazy Lip Clay</span></h2><p style=\"box-sizing:border-box; font-family:SVNMont, sans-serif; padding:0px; white-space-collapse:preserve-breaks; -webkit-font-smoothing:antialiased; line-height:1.38; text-align:justify; margin-top:16px; margin-bottom:16px\"><span style=\"box-sizing:border-box\"><span style=\"font-size:11pt; font-variant-alternates:normal; font-variant-east-asian:normal; font-variant-numeric:normal; font-variant-position:normal; white-space-collapse:preserve\"><span style=\"box-sizing:border-box\"><span style=\"font-family:Arial,sans-serif\"><span style=\"-webkit-font-smoothing:antialiased\"><span style=\"color:#000000\">Cherry Fluff (Hồng hoa anh đào)</span></span></span></span></span></span></p><p style=\"box-sizing:border-box; font-family:SVNMont, sans-serif; padding:0px; white-space-collapse:preserve-breaks; -webkit-font-smoothing:antialiased; line-height:1.38; text-align:justify; margin-top:16px; margin-bottom:16px\"><span style=\"box-sizing:border-box\"><span style=\"font-size:11pt; font-variant-alternates:normal; font-variant-east-asian:normal; font-variant-numeric:normal; font-variant-position:normal; white-space-collapse:preserve\"><span style=\"box-sizing:border-box\"><span style=\"font-family:Arial,sans-serif\"><span style=\"-webkit-font-smoothing:antialiased\"><span style=\"color:#000000\">Common Stranger (cam gạch)</span></span></span></span></span></span></p><p style=\"box-sizing:border-box; font-family:SVNMont, sans-serif; padding:0px; white-space-collapse:preserve-breaks; -webkit-font-smoothing:antialiased; line-height:1.38; text-align:justify; margin-top:16px; margin-bottom:16px\"><span style=\"box-sizing:border-box\"><span style=\"font-size:11pt; font-variant-alternates:normal; font-variant-east-asian:normal; font-variant-numeric:normal; font-variant-position:normal; white-space-collapse:preserve\"><span style=\"box-sizing:border-box\"><span style=\"font-family:Arial,sans-serif\"><span style=\"-webkit-font-smoothing:antialiased\"><span style=\"color:#000000\">Hipamine (Đỏ nâu đất)</span></span></span></span></span></span></p><p style=\"box-sizing:border-box; font-family:SVNMont, sans-serif; padding:0px; white-space-collapse:preserve-breaks; -webkit-font-smoothing:antialiased; line-height:1.38; text-align:justify; margin-top:16px; margin-bottom:16px\"><span style=\"box-sizing:border-box\"><span style=\"font-size:11pt; font-variant-alternates:normal; font-variant-east-asian:normal; font-variant-numeric:normal; font-variant-position:normal; white-space-collapse:preserve\"><span style=\"box-sizing:border-box\"><span style=\"font-family:Arial,sans-serif\"><span style=\"-webkit-font-smoothing:antialiased\"><span style=\"color:#000000\">Warm Brownie (Cam nâu tây)</span></span></span></span></span></span></p><p style=\"box-sizing:border-box; font-family:SVNMont, sans-serif; padding:0px; white-space-collapse:preserve-breaks; -webkit-font-smoothing:antialiased; line-height:1.38; text-align:justify; margin-top:16px; margin-bottom:16px\"><span style=\"box-sizing:border-box\"><span style=\"font-size:11pt; font-variant-alternates:normal; font-variant-east-asian:normal; font-variant-numeric:normal; font-variant-position:normal; white-space-collapse:preserve\"><span style=\"box-sizing:border-box\"><span style=\"font-family:Arial,sans-serif\"><span style=\"-webkit-font-smoothing:antialiased\"><span style=\"color:#000000\">Whip Red (Đỏ hồng đất)</span></span></span></span></span></span></p><p style=\"box-sizing:border-box; font-family:SVNMont, sans-serif; padding:0px; white-space-collapse:preserve-breaks; -webkit-font-smoothing:antialiased; line-height:1.38; text-align:justify; margin-top:16px; margin-bottom:16px\"><span style=\"box-sizing:border-box\"><span style=\"font-size:11pt; font-variant-alternates:normal; font-variant-east-asian:normal; font-variant-numeric:normal; font-variant-position:normal; white-space-collapse:preserve\"><span style=\"box-sizing:border-box\"><span style=\"font-family:Arial,sans-serif\"><span style=\"-webkit-font-smoothing:antialiased\"><span style=\"color:#000000\">PaintingCot</span></span></span></span></span></span></p><p style=\"box-sizing:border-box; font-family:SVNMont, sans-serif; padding:0px; white-space-collapse:preserve-breaks; -webkit-font-smoothing:antialiased; line-height:1.38; text-align:justify; margin-top:16px; margin-bottom:16px\"><span style=\"box-sizing:border-box\"><span style=\"font-size:11pt; font-variant-alternates:normal; font-variant-east-asian:normal; font-variant-numeric:normal; font-variant-position:normal; white-space-collapse:preserve\"><span style=\"box-sizing:border-box\"><span style=\"font-family:Arial,sans-serif\"><span style=\"-webkit-font-smoothing:antialiased\"><span style=\"color:#000000\">Butter Beige (cam đào)</span></span></span></span></span></span></p><p style=\"box-sizing:border-box; font-family:SVNMont, sans-serif; padding:0px; white-space-collapse:preserve-breaks; -webkit-font-smoothing:antialiased; line-height:1.38; text-align:justify; margin-top:16px; margin-bottom:16px\"><span style=\"box-sizing:border-box\"><span style=\"font-size:11pt; font-variant-alternates:normal; font-variant-east-asian:normal; font-variant-numeric:normal; font-variant-position:normal; white-space-collapse:preserve\"><span style=\"box-sizing:border-box\"><span style=\"font-family:Arial,sans-serif\"><span style=\"-webkit-font-smoothing:antialiased\"><span style=\"color:#000000\">Typegirl (Hồng lựu)</span></span></span></span></span></span></p><p style=\"box-sizing:border-box; font-family:SVNMont, sans-serif; padding:0px; white-space-collapse:preserve-breaks; -webkit-font-smoothing:antialiased; line-height:1.38; text-align:justify; margin-top:16px; margin-bottom:16px\"><span style=\"box-sizing:border-box\"><span style=\"font-size:11pt; font-variant-alternates:normal; font-variant-east-asian:normal; font-variant-numeric:normal; font-variant-position:normal; white-space-collapse:preserve\"><span style=\"box-sizing:border-box\"><span style=\"font-family:Arial,sans-serif\"><span style=\"-webkit-font-smoothing:antialiased\"><span style=\"color:#000000\">MauvBrown (Nâu đỏ đất)</span></span></span></span></span></span></p><p style=\"box-sizing:border-box; font-family:SVNMont, sans-serif; padding:0px; white-space-collapse:preserve-breaks; -webkit-font-smoothing:antialiased; line-height:1.38; text-align:justify; margin-top:16px; margin-bottom:16px\"><span style=\"box-sizing:border-box\"><span style=\"font-size:11pt; font-variant-alternates:normal; font-variant-east-asian:normal; font-variant-numeric:normal; font-variant-position:normal; white-space-collapse:preserve\"><span style=\"box-sizing:border-box\"><span style=\"font-family:Arial,sans-serif\"><span style=\"-webkit-font-smoothing:antialiased\"><span style=\"color:#000000\">Plum Pudding (Đỏ mận)</span></span></span></span></span></span></p><span style=\"box-sizing:border-box\"><img style=\"box-sizing:border-box; font-family:SVNMont, sans-serif; vertical-align:middle; border-style:none; padding:0px; display:block; max-width:100%; -webkit-font-smoothing:antialiased; color:black\" src=\"/images/ec38e682-1b1b-46d5-a9a4-3137e1c3a548.webp\"></span><h2 id=\"true\" style=\"box-sizing:border-box; font-family:SVNMont, sans-serif; color:rgba(0, 0, 0, 0.85); font-weight:600; font-size:30px; padding:0px; line-height:1.35; -webkit-font-smoothing:antialiased; margin-bottom:7px\"><br style=\"box-sizing:border-box; font-family:SVNMont, sans-serif\"><span style=\"box-sizing:border-box\">Hướng dẫn sử dụng</span></h2><p style=\"box-sizing:border-box; font-family:SVNMont, sans-serif; padding:0px; white-space-collapse:preserve-breaks; -webkit-font-smoothing:antialiased; line-height:1.38; text-align:justify; margin-top:16px; margin-bottom:16px\"><span style=\"box-sizing:border-box\"><span style=\"font-size:11pt; font-variant-alternates:normal; font-variant-east-asian:normal; font-variant-numeric:normal; font-variant-position:normal; white-space-collapse:preserve\"><span style=\"box-sizing:border-box\"><span style=\"font-family:Arial,sans-serif\"><span style=\"-webkit-font-smoothing:antialiased\"><span style=\"color:#000000\">Thoa trực tiếp lên môi. Tô nhiều lớp để được màu sắc yêu thích</span></span></span></span></span></span></p></div><img style=\"box-sizing:border-box; font-family:SVNMont, sans-serif; vertical-align:middle; border-style:none; padding:0px; display:block; max-width:100%; -webkit-font-smoothing:antialiased; color:#000000; font-size:14px; font-style:normal; font-variant-ligatures:normal; font-weight:400; text-align:left; white-space:normal; background-color:#ffffff; text-decoration-thickness:initial; text-decoration-style:initial; text-decoration-color:initial\" src=\"/images/2ab6acae-a8fb-4f13-ba46-54067ef34240.webp\">","featured_image":"/assets/cdn.hstatic.net/products/200001097946/7b4f585d-bb1f-4acb-9d27-7790990b_c23cbaf36d9b4dfe8b6a9f86b42759cf.webp","handle":"son-kem-3ce-hazy-lip-clay-4g","id":1072345228,"images":["/assets/cdn.hstatic.net/products/200001097946/7b4f585d-bb1f-4acb-9d27-7790990b_c23cbaf36d9b4dfe8b6a9f86b42759cf.webp","/assets/cdn.hstatic.net/products/200001097946/51a04a04-b350-4c3a-8030-1f3c389a_7dc71bd595444b54b2ef58095edd2432.webp","/assets/cdn.hstatic.net/products/200001097946/8edb2ad6-45ac-4569-bb1d-21ccbba2_6d151a14537e485baae984c3f0bc08fa.webp","/assets/cdn.hstatic.net/products/200001097946/790c0024-38e3-4c8b-acd8-cf413491_e7ee603fb4284ccca4b8cad8813d6cfe.webp","/assets/cdn.hstatic.net/products/200001097946/313dc821-2ec6-40d0-9c61-93a256bf_109153feb64e45f9be90542481400616.webp","/assets/cdn.hstatic.net/products/200001097946/65961527-1b7c-4efe-b0de-ef945710_4dc36f2a114342c8a37d2b8f3c303fdc.webp","/assets/cdn.hstatic.net/products/200001097946/093ee678-f0df-4ee9-94ad-f14c2829_fd152787ea7b4bd18c6dc08b1d8f48e7.webp","/assets/cdn.hstatic.net/products/200001097946/a973cea9-674a-434a-93a9-dd4b24b8_805ec85bf31a423faea2d0056cad6a29.webp","/assets/cdn.hstatic.net/products/200001097946/ef19ff1a-d72b-467e-8525-714f5b14_4047766a2884422ab7e665e22d07af61.webp","/assets/cdn.hstatic.net/products/200001097946/13250c97-63ef-48f2-8e36-8c1f2929_be21ac7b4c954a68ac8e2b21cc2a23f8.webp"],"options":["Màu sắc"],"price":39800000.0,"price_max":39800000.0,"price_min":39800000.0,"price_varies":false,"tags":["khung2","soluong_199"],"template_suffix":null,"title":"Son Kem 3CE Hazy Lip Clay 4g","type":"Trang điểm","url":"/products/son-kem-3ce-hazy-lip-clay-4g","pagetitle":"Son Kem 3CE Hazy Lip Clay 4g","metadescription":"Công dụng chính: Son kem 3CE Hazy Lip Clay với chất son xốp mịn, cho đôi môi nổi bật và nhẹ nhàng, không lo trôi son ngay cả khi ăn uống.Hiệu ứng: Lì, mờĐiểm nổi bật của son kem 3CE Hazy Lip Clay- Chất son kem 3CE xốp mịn, dàn trải mịn màng trên bờ môi, để lại hiệu ứng mờ xinh đẹp- Khả năng bám màu lâu, lớp son base lư","variants":[{"id":1164002619,"barcode":null,"available":true,"price":39800000.0,"sku":null,"option1":"Cherry Fluff","option2":"","option3":"","options":["Cherry Fluff"],"inventory_quantity":11.0,"old_inventory_quantity":11.0,"title":"Cherry Fluff","weight":0.0,"compare_at_price":0.0,"inventory_management":"mrweb","inventory_policy":"continue","selected":false,"url":null,"featured_image":{"id":1656079396,"created_at":"0001-01-01T00:00:00","position":2,"product_id":1072345228,"updated_at":"0001-01-01T00:00:00","src":"/assets/cdn.hstatic.net/products/200001097946/51a04a04-b350-4c3a-8030-1f3c389a_7dc71bd595444b54b2ef58095edd2432.webp","variant_ids":[1164002619]}},{"id":1164002693,"barcode":null,"available":true,"price":39800000.0,"sku":null,"option1":"Common Stranger","option2":"","option3":"","options":["Common Stranger"],"inventory_quantity":12.0,"old_inventory_quantity":12.0,"title":"Common Stranger","weight":0.0,"compare_at_price":0.0,"inventory_management":"mrweb","inventory_policy":"continue","selected":false,"url":null,"featured_image":{"id":1656079394,"created_at":"0001-01-01T00:00:00","position":3,"product_id":1072345228,"updated_at":"0001-01-01T00:00:00","src":"/assets/cdn.hstatic.net/products/200001097946/8edb2ad6-45ac-4569-bb1d-21ccbba2_6d151a14537e485baae984c3f0bc08fa.webp","variant_ids":[1164002693]}},{"id":1164002694,"barcode":null,"available":true,"price":39800000.0,"sku":null,"option1":"Hipamine","option2":"","option3":"","options":["Hipamine"],"inventory_quantity":13.0,"old_inventory_quantity":13.0,"title":"Hipamine","weight":0.0,"compare_at_price":0.0,"inventory_management":"mrweb","inventory_policy":"continue","selected":false,"url":null,"featured_image":{"id":1656079397,"created_at":"0001-01-01T00:00:00","position":4,"product_id":1072345228,"updated_at":"0001-01-01T00:00:00","src":"/assets/cdn.hstatic.net/products/200001097946/790c0024-38e3-4c8b-acd8-cf413491_e7ee603fb4284ccca4b8cad8813d6cfe.webp","variant_ids":[1164002694]}},{"id":1164002695,"barcode":null,"available":true,"price":39800000.0,"sku":null,"option1":"Warm Brownie","option2":"","option3":"","options":["Warm Brownie"],"inventory_quantity":14.0,"old_inventory_quantity":14.0,"title":"Warm Brownie","weight":0.0,"compare_at_price":0.0,"inventory_management":"mrweb","inventory_policy":"continue","selected":false,"url":null,"featured_image":{"id":1656079399,"created_at":"0001-01-01T00:00:00","position":5,"product_id":1072345228,"updated_at":"0001-01-01T00:00:00","src":"/assets/cdn.hstatic.net/products/200001097946/313dc821-2ec6-40d0-9c61-93a256bf_109153feb64e45f9be90542481400616.webp","variant_ids":[1164002695]}},{"id":1164002696,"barcode":null,"available":true,"price":39800000.0,"sku":null,"option1":"Whip Red","option2":"","option3":"","options":["Whip Red"],"inventory_quantity":15.0,"old_inventory_quantity":15.0,"title":"Whip Red","weight":0.0,"compare_at_price":0.0,"inventory_management":"mrweb","inventory_policy":"continue","selected":false,"url":null,"featured_image":{"id":1656079401,"created_at":"0001-01-01T00:00:00","position":6,"product_id":1072345228,"updated_at":"0001-01-01T00:00:00","src":"/assets/cdn.hstatic.net/products/200001097946/65961527-1b7c-4efe-b0de-ef945710_4dc36f2a114342c8a37d2b8f3c303fdc.webp","variant_ids":[1164002696]}},{"id":1164002697,"barcode":null,"available":true,"price":39800000.0,"sku":null,"option1":"PaintingCot","option2":"","option3":"","options":["PaintingCot"],"inventory_quantity":16.0,"old_inventory_quantity":16.0,"title":"PaintingCot","weight":0.0,"compare_at_price":0.0,"inventory_management":"mrweb","inventory_policy":"continue","selected":false,"url":null,"featured_image":{"id":1656079400,"created_at":"0001-01-01T00:00:00","position":7,"product_id":1072345228,"updated_at":"0001-01-01T00:00:00","src":"/assets/cdn.hstatic.net/products/200001097946/093ee678-f0df-4ee9-94ad-f14c2829_fd152787ea7b4bd18c6dc08b1d8f48e7.webp","variant_ids":[1164002697]}},{"id":1164002698,"barcode":null,"available":true,"price":39800000.0,"sku":null,"option1":"Plum Pudding - đỏ mận","option2":"","option3":"","options":["Plum Pudding - đỏ mận"],"inventory_quantity":17.0,"old_inventory_quantity":17.0,"title":"Plum Pudding - đỏ mận","weight":0.0,"compare_at_price":0.0,"inventory_management":"mrweb","inventory_policy":"continue","selected":false,"url":null,"featured_image":{"id":1656079404,"created_at":"0001-01-01T00:00:00","position":8,"product_id":1072345228,"updated_at":"0001-01-01T00:00:00","src":"/assets/cdn.hstatic.net/products/200001097946/a973cea9-674a-434a-93a9-dd4b24b8_805ec85bf31a423faea2d0056cad6a29.webp","variant_ids":[1164002698]}},{"id":1164002699,"barcode":null,"available":true,"price":39800000.0,"sku":null,"option1":"Typegirl - Hồng lựu","option2":"","option3":"","options":["Typegirl - Hồng lựu"],"inventory_quantity":18.0,"old_inventory_quantity":18.0,"title":"Typegirl - Hồng lựu","weight":0.0,"compare_at_price":0.0,"inventory_management":"mrweb","inventory_policy":"continue","selected":false,"url":null,"featured_image":{"id":1656079403,"created_at":"0001-01-01T00:00:00","position":9,"product_id":1072345228,"updated_at":"0001-01-01T00:00:00","src":"/assets/cdn.hstatic.net/products/200001097946/ef19ff1a-d72b-467e-8525-714f5b14_4047766a2884422ab7e665e22d07af61.webp","variant_ids":[1164002699]}},{"id":1164002700,"barcode":null,"available":true,"price":39800000.0,"sku":null,"option1":"MauvBrown - Nâu đỏ đất","option2":"","option3":"","options":["MauvBrown - Nâu đỏ đất"],"inventory_quantity":19.0,"old_inventory_quantity":19.0,"title":"MauvBrown - Nâu đỏ đất","weight":0.0,"compare_at_price":0.0,"inventory_management":"mrweb","inventory_policy":"continue","selected":false,"url":null,"featured_image":{"id":1656079402,"created_at":"0001-01-01T00:00:00","position":10,"product_id":1072345228,"updated_at":"0001-01-01T00:00:00","src":"/assets/cdn.hstatic.net/products/200001097946/13250c97-63ef-48f2-8e36-8c1f2929_be21ac7b4c954a68ac8e2b21cc2a23f8.webp","variant_ids":[1164002700]}}],"vendor":"3CE","published_at":"2026-01-02T02:49:28.518Z","created_at":"2026-01-02T02:52:05.384Z","not_allow_promotion":false},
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



