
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
		product: {"available":true,"compare_at_price_max":0.0,"compare_at_price_min":0.0,"compare_at_price_varies":false,"compare_at_price":0.0,"content":null,"description":"<br><img src=\"/images/09f3876e-ccea-4525-a3ec-1f8d89b4beb7.webp\"><img src=\"/images/eedaadc7-994b-46b8-abaa-72a4abfec53e.webp\"><img src=\"/images/2b5d84f9-e73e-4f60-a95a-da83c12e2b06.webp\"><img src=\"/images/b8dee069-51fe-485f-8460-1b0392b58aa2.webp\"><p>3CE Velvet Lip Tint là dòng son kem có cấu trúc velvet mỏng nhẹ, có khả năng phủ đều lên đôi môi mang lại hiệu ứng lì cùng cảm giác môi căng đầy, quyến rũ. Dòng son kem 3CE này được áp dụng thành phần cấp ấm cùng thành phần dầu dưỡng, vừa giúp bảo vệ chất lượng son môi vừa giúp dưỡng ẩm cho đôi môi khỏe đẹp, lên màu rạng rỡ hơn.</p><h2 id=\"ilyu\"><strong>Điểm nổi bật của son kem 3CE Velvet Lip Tint</strong></h2><ul><li>Chất liệu kem lì vô cùng mịn mướt, hương thơm ngọt ngào</li><li>Son kem lên màu siêu chuẩn, đồng thời giúp lấp đầy rãnh nhăn môi mà không gây nặng môi</li><li>Chất son lì nhưng không khô môi, tẩy trang sau khi sử dụng nhiều giờ môi vẫn mềm mượt</li><li>Có chất giữ ẩm giúp môi được căng mọng, sức sống</li><li>Bảng màu đa dạng, quyến rũ, phù hợp với nhiều loại da</li></ul><h3><strong>Bảng màu son</strong></h3><p>&nbsp;</p><p><img alt=\"bảng màu son Kem Lì 3CE VELVET LIP TINT 4g\" src=\"/assets/file.hstatic.net/200000223113/file/3ce_velvet_lip_tint_3_9a4f3ebd942041368d32877bc3fbb723.webp\"></p><p>&nbsp;</p><p>#Childlike: Đỏ cam<br>#Daffodil: Đỏ đất<br>#Going Right: Cam hồng đất<br>#Save Me: San hô neon<br>#Taupe: Đỏ nâu<br>#Best Ever: Đỏ thuần<br>#Absorbed: Đỏ hồng<br>#Simply Speaking: Cam đỏ<br>#Private: Đỏ lạnh<br>#Cashmere Nude: Hồng đất<br>#Definition: Đỏ đất<br>#Walk N Talk: Nâu đào trầm<br>#New Nude: nude mật ong<br>#Pink Break : hồng phai<br>#Speak Up : lê đỏ ngâm<br>#Bitter Hour : đỏ gỗ đất</p><img src=\"/images/94e06ea6-2cd2-49f6-a30d-23b4a9da8929.webp\"><h3 id=\"irr0g\"><strong>Hướng dẫn sử dụng</strong></h3><p>Đánh lòng môi và toàn môi đều phù hợp.</p><img src=\"/images/7d8f5392-ea01-4601-bb02-2337805a093b.webp\">","featured_image":"/assets/cdn.hstatic.net/products/200001097946/f0d7ca9b-4f88-4c71-8314-78d63787_43422a304fce4ca7be898e2488686bcd.webp","handle":"son-kem-li-3ce-velvet-lip-tint-4g","id":1072345509,"images":["/assets/cdn.hstatic.net/products/200001097946/f0d7ca9b-4f88-4c71-8314-78d63787_43422a304fce4ca7be898e2488686bcd.webp","/assets/cdn.hstatic.net/products/200001097946/3ce_velvet_lip_tint_childlike_f0_7740053b215e41798749da818721779c.webp","/assets/cdn.hstatic.net/products/200001097946/3ce_velvet_lip_tint_daffodil_cb4_946a810570014be0b4e59dde015be131.webp","/assets/cdn.hstatic.net/products/200001097946/3ce_velvet_lip_tint_going_right_95e0c97e00aa45379be24afcd6957e74.webp","/assets/cdn.hstatic.net/products/200001097946/3ce_velvet_lip_tint_taupe_a47e16_fc508bca665c4da281230e422417acc4.webp","/assets/cdn.hstatic.net/products/200001097946/3ce_velvet_lip_tint_best_ever_d3_e08d172395a7424e84fe0b7fcc58531d.webp","/assets/cdn.hstatic.net/products/200001097946/a7721b33-f0a0-40b6-8b96-f137aff8_28b20ea6e02049aebc434b7184a98fac.webp","/assets/cdn.hstatic.net/products/200001097946/33b6936d-56a5-48e7-9690-b90d5970_2ae2591ab51d4c70855a179d40761f77.webp","/assets/cdn.hstatic.net/products/200001097946/a5d55ec2-acac-48e2-90cd-bdf2e26c_ca9d5d623b5242a985bc10601f818334.webp","/assets/cdn.hstatic.net/products/200001097946/491f5381-c4a5-4779-b57a-56b1083f_187608f2e4584cd5a2055330a2cb2bf1.webp"],"options":["Màu sắc"],"price":37800000.0,"price_max":37800000.0,"price_min":37800000.0,"price_varies":false,"tags":["khung1"],"template_suffix":null,"title":"Son Kem Lì 3CE Velvet Lip Tint 4G","type":"Trang điểm","url":"/products/son-kem-li-3ce-velvet-lip-tint-4g","pagetitle":"Son Kem Lì 3CE Velvet Lip Tint 4G","metadescription":"3CE Velvet Lip Tint là dòng son kem có cấu trúc velvet mỏng nhẹ, có khả năng phủ đều lên đôi môi mang lại hiệu ứng lì cùng cảm giác môi căng đầy, quyến rũ. Dòng son kem 3CE này được áp dụng thành phần cấp ấm cùng thành phần dầu dưỡng, vừa giúp bảo vệ chất lượng son môi vừa giúp dưỡng ẩm cho đôi môi khỏe đẹp, lên màu rạ","variants":[{"id":1164003084,"barcode":null,"available":true,"price":37800000.0,"sku":null,"option1":"Childllike","option2":"","option3":"","options":["Childllike"],"inventory_quantity":1.0,"old_inventory_quantity":1.0,"title":"Childllike","weight":0.0,"compare_at_price":0.0,"inventory_management":null,"inventory_policy":"deny","selected":false,"url":null,"featured_image":{"id":1656083405,"created_at":"0001-01-01T00:00:00","position":2,"product_id":1072345509,"updated_at":"0001-01-01T00:00:00","src":"/assets/cdn.hstatic.net/products/200001097946/3ce_velvet_lip_tint_childlike_f0_7740053b215e41798749da818721779c.webp","variant_ids":[1164003084]}},{"id":1164003085,"barcode":null,"available":true,"price":37800000.0,"sku":null,"option1":"Daffodil","option2":"","option3":"","options":["Daffodil"],"inventory_quantity":1.0,"old_inventory_quantity":1.0,"title":"Daffodil","weight":0.0,"compare_at_price":0.0,"inventory_management":null,"inventory_policy":"deny","selected":false,"url":null,"featured_image":{"id":1656083409,"created_at":"0001-01-01T00:00:00","position":3,"product_id":1072345509,"updated_at":"0001-01-01T00:00:00","src":"/assets/cdn.hstatic.net/products/200001097946/3ce_velvet_lip_tint_daffodil_cb4_946a810570014be0b4e59dde015be131.webp","variant_ids":[1164003085]}},{"id":1164003086,"barcode":null,"available":true,"price":37800000.0,"sku":null,"option1":"Going Right","option2":"","option3":"","options":["Going Right"],"inventory_quantity":1.0,"old_inventory_quantity":1.0,"title":"Going Right","weight":0.0,"compare_at_price":0.0,"inventory_management":null,"inventory_policy":"deny","selected":false,"url":null,"featured_image":{"id":1656083404,"created_at":"0001-01-01T00:00:00","position":4,"product_id":1072345509,"updated_at":"0001-01-01T00:00:00","src":"/assets/cdn.hstatic.net/products/200001097946/3ce_velvet_lip_tint_going_right_95e0c97e00aa45379be24afcd6957e74.webp","variant_ids":[1164003086]}},{"id":1164003087,"barcode":null,"available":true,"price":37800000.0,"sku":null,"option1":"Taupe","option2":"","option3":"","options":["Taupe"],"inventory_quantity":1.0,"old_inventory_quantity":1.0,"title":"Taupe","weight":0.0,"compare_at_price":0.0,"inventory_management":null,"inventory_policy":"deny","selected":false,"url":null,"featured_image":{"id":1656083407,"created_at":"0001-01-01T00:00:00","position":5,"product_id":1072345509,"updated_at":"0001-01-01T00:00:00","src":"/assets/cdn.hstatic.net/products/200001097946/3ce_velvet_lip_tint_taupe_a47e16_fc508bca665c4da281230e422417acc4.webp","variant_ids":[1164003087]}},{"id":1164003088,"barcode":null,"available":true,"price":37800000.0,"sku":null,"option1":"Best Ever","option2":"","option3":"","options":["Best Ever"],"inventory_quantity":1.0,"old_inventory_quantity":1.0,"title":"Best Ever","weight":0.0,"compare_at_price":0.0,"inventory_management":null,"inventory_policy":"deny","selected":false,"url":null,"featured_image":{"id":1656083406,"created_at":"0001-01-01T00:00:00","position":6,"product_id":1072345509,"updated_at":"0001-01-01T00:00:00","src":"/assets/cdn.hstatic.net/products/200001097946/3ce_velvet_lip_tint_best_ever_d3_e08d172395a7424e84fe0b7fcc58531d.webp","variant_ids":[1164003088]}},{"id":1164003089,"barcode":null,"available":true,"price":37800000.0,"sku":null,"option1":"Private","option2":"","option3":"","options":["Private"],"inventory_quantity":1.0,"old_inventory_quantity":1.0,"title":"Private","weight":0.0,"compare_at_price":0.0,"inventory_management":null,"inventory_policy":"deny","selected":false,"url":null,"featured_image":{"id":1656083412,"created_at":"0001-01-01T00:00:00","position":7,"product_id":1072345509,"updated_at":"0001-01-01T00:00:00","src":"/assets/cdn.hstatic.net/products/200001097946/a7721b33-f0a0-40b6-8b96-f137aff8_28b20ea6e02049aebc434b7184a98fac.webp","variant_ids":[1164003089]}},{"id":1164003090,"barcode":null,"available":true,"price":37800000.0,"sku":null,"option1":"Cashmere Nude","option2":"","option3":"","options":["Cashmere Nude"],"inventory_quantity":1.0,"old_inventory_quantity":1.0,"title":"Cashmere Nude","weight":0.0,"compare_at_price":0.0,"inventory_management":null,"inventory_policy":"deny","selected":false,"url":null,"featured_image":{"id":1656083411,"created_at":"0001-01-01T00:00:00","position":8,"product_id":1072345509,"updated_at":"0001-01-01T00:00:00","src":"/assets/cdn.hstatic.net/products/200001097946/33b6936d-56a5-48e7-9690-b90d5970_2ae2591ab51d4c70855a179d40761f77.webp","variant_ids":[1164003090]}},{"id":1164003091,"barcode":null,"available":true,"price":37800000.0,"sku":null,"option1":"Definition","option2":"","option3":"","options":["Definition"],"inventory_quantity":1.0,"old_inventory_quantity":1.0,"title":"Definition","weight":0.0,"compare_at_price":0.0,"inventory_management":null,"inventory_policy":"deny","selected":false,"url":null,"featured_image":{"id":1656083410,"created_at":"0001-01-01T00:00:00","position":9,"product_id":1072345509,"updated_at":"0001-01-01T00:00:00","src":"/assets/cdn.hstatic.net/products/200001097946/a5d55ec2-acac-48e2-90cd-bdf2e26c_ca9d5d623b5242a985bc10601f818334.webp","variant_ids":[1164003091]}},{"id":1164003092,"barcode":null,"available":true,"price":37800000.0,"sku":null,"option1":"Walk N Talk","option2":"","option3":"","options":["Walk N Talk"],"inventory_quantity":1.0,"old_inventory_quantity":1.0,"title":"Walk N Talk","weight":0.0,"compare_at_price":0.0,"inventory_management":null,"inventory_policy":"deny","selected":false,"url":null,"featured_image":{"id":1656083408,"created_at":"0001-01-01T00:00:00","position":10,"product_id":1072345509,"updated_at":"0001-01-01T00:00:00","src":"/assets/cdn.hstatic.net/products/200001097946/491f5381-c4a5-4779-b57a-56b1083f_187608f2e4584cd5a2055330a2cb2bf1.webp","variant_ids":[1164003092]}}],"vendor":"3CE","published_at":"2026-01-02T02:57:04.531Z","created_at":"2026-01-02T03:05:24.937Z","not_allow_promotion":false},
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



