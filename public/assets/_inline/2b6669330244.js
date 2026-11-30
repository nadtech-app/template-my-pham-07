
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
		product: {"available":true,"compare_at_price_max":0.0,"compare_at_price_min":0.0,"compare_at_price_varies":false,"compare_at_price":0.0,"content":null,"description":"<div style=\"box-sizing:border-box; font-family:SVNMont, sans-serif; color:#000000; font-size:14px; font-style:normal; font-variant-ligatures:normal; font-weight:400; text-align:justify; white-space:normal; background-color:#ffffff; text-decoration-thickness:initial; text-decoration-style:initial; text-decoration-color:initial\"><div id=\"true\" style=\"box-sizing:border-box; font-family:Poppins, sans-serif; -webkit-font-smoothing:antialiased; padding:10px; text-align:justify\"><span style=\"box-sizing:border-box\"><span style=\"font-family:SVNMont,sans-serif\"><span style=\"-webkit-font-smoothing:antialiased\"><img style=\"box-sizing:border-box; font-family:SVNMont, sans-serif; vertical-align:middle; border-style:none; padding:0px; display:block; max-width:100%; -webkit-font-smoothing:antialiased; color:black; width:1000px\" src=\"/images/1169badb-b7b2-4625-9f24-99dc5d28f4c6.webp\"><img style=\"box-sizing:border-box; font-family:SVNMont, sans-serif; vertical-align:middle; border-style:none; padding:0px; display:block; max-width:100%; -webkit-font-smoothing:antialiased; color:black; width:1000px\" src=\"/images/b5127058-f136-42a2-9020-fd8c4e1ca6e4.webp\"><img style=\"box-sizing:border-box; font-family:SVNMont, sans-serif; vertical-align:middle; border-style:none; padding:0px; display:block; max-width:100%; -webkit-font-smoothing:antialiased; color:black; width:1000px\" src=\"/images/fd824c05-0e2d-4656-ba83-debd46f01d90.webp\"><img style=\"box-sizing:border-box; font-family:SVNMont, sans-serif; vertical-align:middle; border-style:none; padding:0px; display:block; max-width:100%; -webkit-font-smoothing:antialiased; color:black; width:1000px\" src=\"/images/021a3364-f463-4b8c-af48-6b419a40cbe7.webp\"><img style=\"box-sizing:border-box; font-family:SVNMont, sans-serif; vertical-align:middle; border-style:none; padding:0px; display:block; max-width:100%; -webkit-font-smoothing:antialiased; color:black; width:1000px\" src=\"/images/785bd137-61d4-43a9-97f1-4602eb075fce.webp\"><img style=\"box-sizing:border-box; font-family:SVNMont, sans-serif; vertical-align:middle; border-style:none; padding:0px; display:block; max-width:100%; -webkit-font-smoothing:antialiased; color:black; width:1000px\" src=\"/images/116f0d9e-e3f1-42cc-8828-882fca8a4c69.webp\"><img style=\"box-sizing:border-box; font-family:SVNMont, sans-serif; vertical-align:middle; border-style:none; padding:0px; display:block; max-width:100%; -webkit-font-smoothing:antialiased; color:black; width:1000px\" src=\"/images/7b680d6f-b522-4a64-ac47-ae1db8bac886.webp\"><img style=\"box-sizing:border-box; font-family:SVNMont, sans-serif; vertical-align:middle; border-style:none; padding:0px; display:block; max-width:100%; -webkit-font-smoothing:antialiased; color:black; width:1000px\" src=\"/images/d5b6ba5d-526b-47a4-90fa-545b8927b84a.webp\"><img style=\"box-sizing:border-box; font-family:SVNMont, sans-serif; vertical-align:middle; border-style:none; padding:0px; display:block; max-width:100%; -webkit-font-smoothing:antialiased; color:black; width:1000px\" src=\"/images/c452177b-bef2-4b69-a607-6e50ef9e753b.webp\"><img style=\"box-sizing:border-box; font-family:SVNMont, sans-serif; vertical-align:middle; border-style:none; padding:0px; display:block; max-width:100%; -webkit-font-smoothing:antialiased; color:black; width:1000px\" src=\"/images/ba029b9e-59ff-44ac-9b7e-462bb3fad26c.webp\"><img style=\"box-sizing:border-box; font-family:SVNMont, sans-serif; vertical-align:middle; border-style:none; padding:0px; display:block; max-width:100%; -webkit-font-smoothing:antialiased; color:black; width:1000px\" src=\"/images/cd631159-f813-429a-8369-4716c9cedbed.webp\"><img style=\"box-sizing:border-box; font-family:SVNMont, sans-serif; vertical-align:middle; border-style:none; padding:0px; display:block; max-width:100%; -webkit-font-smoothing:antialiased; color:black; width:1000px\" src=\"/images/6d83fbf7-b670-4bd8-a083-9e81b58b32ea.webp\"><img style=\"box-sizing:border-box; font-family:SVNMont, sans-serif; vertical-align:middle; border-style:none; padding:0px; display:block; max-width:100%; -webkit-font-smoothing:antialiased; color:black\" src=\"/images/41250b77-b85a-424a-bf78-6ce42af96e47.webp\"></span></span></span><div id=\"true\" style=\"box-sizing:border-box; font-family:SVNMont, sans-serif; -webkit-font-smoothing:antialiased; padding:10px\"><p style=\"box-sizing:border-box; font-family:SVNMont, sans-serif; padding:0px; white-space-collapse:preserve-breaks; -webkit-font-smoothing:antialiased\" class=\"MsoNormal\"><span style=\"box-sizing:border-box\"><span style=\"box-sizing:border-box\"><span style=\"font-family:SVNMont,sans-serif\"><span style=\"font-weight:600\"><span style=\"-webkit-font-smoothing:antialiased\">Son dưỡng Freshian Sensual Vegan Lip Balm</span></span></span></span> được sản xuất theo công thức thuần chay, đã được Hiệp hội Thuần Chay Hàn Quốc chứng nhận. Sản phẩm chứa công thức siêu dưỡng ẩm, chủ yếu là bơ hạt mỡ giúp cấp ẩm lên đến 6 giờ, mang lại đôi môi mềm mại, ngừa môi nứt nẻ, khô sần.</span></p><p style=\"box-sizing:border-box; font-family:SVNMont, sans-serif; padding:0px; white-space-collapse:preserve-breaks; -webkit-font-smoothing:antialiased\" class=\"MsoNormal\"><span style=\"box-sizing:border-box\">Với kết cấu mềm như bơ tan chảy khi thoa lên môi sẽ nhanh chóng tạo lớp màng ẩm mỏng mịn, không dính rít khi sử dụng. Đặc biệt sắc son sẽ tùy vào sắc độ da và nhiệt độ môi của mỗi người mà lên màu đậm nhạt khác nhau. Mang lại trải nghiệm thú vị khi sử dụng.</span></p><p style=\"box-sizing:border-box; font-family:SVNMont, sans-serif; padding:0px; white-space-collapse:preserve-breaks; -webkit-font-smoothing:antialiased\" class=\"MsoNormal\"><span style=\"box-sizing:border-box\">Một điều tạo nên sự đặc biệt cho thương hiệu Freshian là ứng dụng sản xuất hộp đựng bằng công nghệ Bio-PET, sử dụng nguyên liệu thô mía và tinh bột ngô phân hủy nhanh trong môi trường, hạn chế ảnh hưởng đến hệ sinh thái. Không chứa 10 thành phần hóa họá, lành tính cho da.</span></p></div><h2 id=\"true\" style=\"box-sizing:border-box; font-family:SVNMont, sans-serif; color:#000000; font-weight:600; font-size:30px; padding:0px; -webkit-font-smoothing:antialiased; line-height:1.35; margin-top:17px\"><span style=\"box-sizing:border-box\"><span style=\"box-sizing:border-box\"><span style=\"font-family:SVNMont,sans-serif\"><span style=\"-webkit-font-smoothing:antialiased\">Ưu điểm nổi bật&nbsp;</span></span></span>Freshian Sensual Vegan Lip Balm</span></h2><p style=\"box-sizing:border-box; font-family:SVNMont, sans-serif; padding:0px; white-space-collapse:preserve-breaks; -webkit-font-smoothing:antialiased\" class=\"MsoNormal\">&nbsp;</p><div id=\"true\" style=\"box-sizing:border-box; font-family:SVNMont, sans-serif; -webkit-font-smoothing:antialiased; padding:10px\"><p style=\"box-sizing:border-box; font-family:SVNMont, sans-serif; padding:0px; white-space-collapse:preserve-breaks; -webkit-font-smoothing:antialiased\" class=\"MsoNormal\"><span style=\"box-sizing:border-box\"><span style=\"box-sizing:border-box\"><span style=\"font-family:SVNMont,sans-serif\"><span style=\"font-weight:600\"><span style=\"-webkit-font-smoothing:antialiased\">Thành Phần Thuần Chay: </span></span></span></span>Sản phẩm được chứng nhận thuần chay, không chứa bất kỳ thành phần nào có nguồn gốc động vật và không thử nghiệm trên động vật..</span></p><p style=\"box-sizing:border-box; font-family:SVNMont, sans-serif; padding:0px; white-space-collapse:preserve-breaks; -webkit-font-smoothing:antialiased\" class=\"MsoNormal\"><span style=\"box-sizing:border-box\"><span style=\"box-sizing:border-box\"><span style=\"font-family:SVNMont,sans-serif\"><span style=\"font-weight:600\"><span style=\"-webkit-font-smoothing:antialiased\">Dưỡng Ẩm Sâu</span></span></span></span>: Với các thành phần dưỡng ẩm tự nhiên như bơ hạt mỡ (shea butter), bơ ca cao và vitamin E giúp cung cấp độ ẩm sâu cho môi, ngăn ngừa tình trạng khô và nứt nẻ, giữ cho đôi môi luôn mềm mịn và căng mọng.</span></p><p style=\"box-sizing:border-box; font-family:SVNMont, sans-serif; padding:0px; white-space-collapse:preserve-breaks; -webkit-font-smoothing:antialiased\" class=\"MsoNormal\"><span style=\"box-sizing:border-box\"><span style=\"box-sizing:border-box\"><span style=\"font-family:SVNMont,sans-serif\"><span style=\"font-weight:600\"><span style=\"-webkit-font-smoothing:antialiased\">Làm Dịu và Bảo Vệ Môi:</span></span></span></span> chiết xuất hoa dâm bụt, hoa trà, hoa hồng Provence, dầu hạt mắc ca, bơ hạt mỡ, rễ cây deodeok, quả sung, lá chanh, quả lựu, 5 loại axit hyaluronic acid, rau má… giúp cấp ẩm, giảm nếp nhăn trên môi, làm dịu da và bảo vệ da khỏi các tác nhân gây hại.</span></p><p style=\"box-sizing:border-box; font-family:SVNMont, sans-serif; padding:0px; white-space-collapse:preserve-breaks; -webkit-font-smoothing:antialiased\" class=\"MsoNormal\"><span style=\"box-sizing:border-box\"><span style=\"box-sizing:border-box\"><span style=\"font-family:SVNMont,sans-serif\"><span style=\"font-weight:600\"><span style=\"-webkit-font-smoothing:antialiased\">Không Chứa Hóa Chất Gây Hại:</span></span></span></span> Son dưỡng không chứa paraben, sulfate, và các hóa chất gây hại khác. Điều này giúp đảm bảo an toàn cho đôi môi, kể cả đối với làn da nhạy cảm.</span></p><p style=\"box-sizing:border-box; font-family:SVNMont, sans-serif; padding:0px; white-space-collapse:preserve-breaks; -webkit-font-smoothing:antialiased\" class=\"MsoNormal\"><span style=\"box-sizing:border-box\"><span style=\"box-sizing:border-box\"><span style=\"font-family:SVNMont,sans-serif\"><span style=\"font-weight:600\"><span style=\"-webkit-font-smoothing:antialiased\">Mùi Hương Tự Nhiên</span></span></span></span>: Sản phẩm có mùi hương nhẹ nhàng và dễ chịu từ các thành phần tự nhiên, không chứa hương liệu nhân tạo, mang lại cảm giác thư giãn và dễ chịu khi sử dụng.</span></p><p style=\"box-sizing:border-box; font-family:SVNMont, sans-serif; padding:0px; white-space-collapse:preserve-breaks; -webkit-font-smoothing:antialiased\" class=\"MsoNormal\"><span style=\"box-sizing:border-box\"><span style=\"box-sizing:border-box\"><span style=\"font-family:SVNMont,sans-serif\"><span style=\"font-weight:600\"><span style=\"-webkit-font-smoothing:antialiased\">Thiết Kế Tiện Lợi: </span></span></span></span>Son dưỡng được thiết kế dưới dạng thỏi nhỏ gọn, dễ dàng mang theo bên mình, thuận tiện cho việc sử dụng mọi lúc, mọi nơi.</span></p></div><p style=\"box-sizing:border-box; font-family:SVNMont, sans-serif; padding:0pt 0pt 12pt; white-space-collapse:preserve-breaks; -webkit-font-smoothing:antialiased; line-height:1.8\">&nbsp;</p><h2 id=\"true\" style=\"box-sizing:border-box; font-family:SVNMont, sans-serif; color:#000000; font-weight:600; font-size:30px; padding:0px; -webkit-font-smoothing:antialiased; line-height:1.35; margin-top:17px\"><span style=\"box-sizing:border-box\"><span style=\"box-sizing:border-box\"><span style=\"font-family:SVNMont,sans-serif\"><span style=\"-webkit-font-smoothing:antialiased\">Bảng màu&nbsp;</span></span></span>Freshian Sensual Vegan Lip Balm</span></h2><p style=\"box-sizing:border-box; font-family:SVNMont, sans-serif; padding:0px; white-space-collapse:preserve-breaks; -webkit-font-smoothing:antialiased\" class=\"MsoNormal\">&nbsp;</p><div id=\"true\" style=\"box-sizing:border-box; font-family:SVNMont, sans-serif; -webkit-font-smoothing:antialiased; padding:10px\"><p style=\"box-sizing:border-box; font-family:SVNMont, sans-serif; padding:0px; white-space-collapse:preserve-breaks; -webkit-font-smoothing:antialiased\" class=\"MsoNormal\"><span style=\"box-sizing:border-box\">01 Calmness: Không màu</span></p><p style=\"box-sizing:border-box; font-family:SVNMont, sans-serif; padding:0px; white-space-collapse:preserve-breaks; -webkit-font-smoothing:antialiased\" class=\"MsoNormal\"><span style=\"box-sizing:border-box\">02 Affection: Màu hồng ảnh tím</span></p><p style=\"box-sizing:border-box; font-family:SVNMont, sans-serif; padding:0px; white-space-collapse:preserve-breaks; -webkit-font-smoothing:antialiased\" class=\"MsoNormal\"><span style=\"box-sizing:border-box\">03 Thrill: Màu đỏ</span></p><p style=\"box-sizing:border-box; font-family:SVNMont, sans-serif; padding:0px; white-space-collapse:preserve-breaks; -webkit-font-smoothing:antialiased\" class=\"MsoNormal\"><span style=\"box-sizing:border-box\">04 Tenderness: Màu cam đất</span></p><p style=\"box-sizing:border-box; font-family:SVNMont, sans-serif; padding:0px; white-space-collapse:preserve-breaks; -webkit-font-smoothing:antialiased\" class=\"MsoNormal\"><span style=\"box-sizing:border-box\">05 Joy: Màu cam san hô</span></p><p style=\"box-sizing:border-box; font-family:SVNMont, sans-serif; padding:0px; white-space-collapse:preserve-breaks; -webkit-font-smoothing:antialiased\" class=\"MsoNormal\"><span style=\"box-sizing:border-box\">06 Lust: Màu hồng đất</span></p><p style=\"box-sizing:border-box; font-family:SVNMont, sans-serif; padding:0px; white-space-collapse:preserve-breaks; -webkit-font-smoothing:antialiased\" class=\"MsoNormal\"><span style=\"box-sizing:border-box\">07 Passion: Màu mận đỏ</span></p><p style=\"box-sizing:border-box; font-family:SVNMont, sans-serif; padding:0px; white-space-collapse:preserve-breaks; -webkit-font-smoothing:antialiased\" class=\"MsoNormal\"><span style=\"box-sizing:border-box\">08 Pride: Màu nâu trầm</span></p><p style=\"box-sizing:border-box; font-family:SVNMont, sans-serif; padding:0px; white-space-collapse:preserve-breaks; -webkit-font-smoothing:antialiased\" class=\"MsoNormal\"><span style=\"box-sizing:border-box\">09 Delight: Màu cam sáng</span></p></div><div id=\"true\" style=\"box-sizing:border-box; font-family:SVNMont, sans-serif; -webkit-font-smoothing:antialiased; padding:10px\"><span style=\"box-sizing:border-box\"><em style=\"-webkit-font-smoothing:antialiased; box-sizing:border-box; font-family:SVNMont,sans-serif\">*Tên màu chỉ là gợi ý. Màu son thực tế lên môi có thể khác tùy vào sắc tố môi của mỗi người.</em></span></div><h2 id=\"true\" style=\"box-sizing:border-box; font-family:SVNMont, sans-serif; color:#000000; font-weight:600; font-size:30px; padding:0px; -webkit-font-smoothing:antialiased; line-height:1.35; margin-top:17px\"><span style=\"box-sizing:border-box\"><span style=\"box-sizing:border-box\"><span style=\"font-family:SVNMont,sans-serif\"><span style=\"-webkit-font-smoothing:antialiased\">Hướng dẫn sử dụng</span></span></span></span></h2><p style=\"box-sizing:border-box; font-family:SVNMont, sans-serif; padding:0px; white-space-collapse:preserve-breaks; -webkit-font-smoothing:antialiased; line-height:1.8; margin-bottom:16px\">&nbsp;</p></div><div id=\"true\" style=\"box-sizing:border-box; font-family:Poppins, sans-serif; -webkit-font-smoothing:antialiased; padding:10px\"><p style=\"box-sizing:border-box; font-family:SVNMont, sans-serif; padding:0px; white-space-collapse:preserve-breaks; -webkit-font-smoothing:antialiased\" class=\"MsoNormal\"><span style=\"box-sizing:border-box\"><span style=\"font-family:SVNMont,sans-serif\"><span style=\"font-weight:600\"><span style=\"-webkit-font-smoothing:antialiased\">Sử Dụng Hàng Ngày: </span></span></span></span>Thoa son dưỡng lên môi hàng ngày, bất cứ khi nào bạn cảm thấy môi khô hoặc cần dưỡng ẩm.</p><p style=\"box-sizing:border-box; font-family:SVNMont, sans-serif; padding:0px; white-space-collapse:preserve-breaks; -webkit-font-smoothing:antialiased\" class=\"MsoNormal\"><span style=\"box-sizing:border-box\"><span style=\"font-family:SVNMont,sans-serif\"><span style=\"font-weight:600\"><span style=\"-webkit-font-smoothing:antialiased\">Trước Khi Thoa Son Màu:</span></span></span></span> Sử dụng son dưỡng làm lớp nền trước khi thoa son màu để giúp môi mềm mịn và son màu lên đều hơn.</p><p style=\"box-sizing:border-box; font-family:SVNMont, sans-serif; padding:0px; white-space-collapse:preserve-breaks; -webkit-font-smoothing:antialiased\" class=\"MsoNormal\"><span style=\"box-sizing:border-box\"><span style=\"font-family:SVNMont,sans-serif\"><span style=\"font-weight:600\"><span style=\"-webkit-font-smoothing:antialiased\">Trước Khi Đi Ngủ: </span></span></span></span>Thoa một lớp dày son dưỡng trước khi đi ngủ để môi được dưỡng ẩm suốt đêm, giúp bạn thức dậy với đôi môi mềm mại và tươi tắn.</p></div></div>","featured_image":"/assets/cdn.hstatic.net/products/200001097946/12b4aa68-28c4-479f-a061-e30aa67b_8fae406a7e1a405d9d2c2367eaed2ca4.webp","handle":"son-duong-freshian-thuan-chay-lam-mem-moi-sensual-vegan-lip-balm-3-3g","id":1072345126,"images":["/assets/cdn.hstatic.net/products/200001097946/12b4aa68-28c4-479f-a061-e30aa67b_8fae406a7e1a405d9d2c2367eaed2ca4.webp","/assets/cdn.hstatic.net/products/200001097946/358d524e-e959-4b1f-90c1-1358bb19_4926aa50db9e4fc3be2f2732f45b5b64.webp","/assets/cdn.hstatic.net/products/200001097946/8fa27cef-e577-47e1-81ab-7e649715_e0e856956c854509a3407fe1ed2fa139.webp","/assets/cdn.hstatic.net/products/200001097946/42982620-fc34-4881-b156-7f22dae9_ac05f48fd3544b91b0b2b65d98cb0b26.webp","/assets/cdn.hstatic.net/products/200001097946/1d13bcd6-f39a-49b9-91f7-d2ab3e47_625a60402ff24057901886a3fb8060ef.webp","/assets/cdn.hstatic.net/products/200001097946/a8b276ba-09d0-4434-aca3-aa096911_cb3a0c506ff64163b44c0664c512c064.webp"],"options":["Màu sắc"],"price":56900000.0,"price_max":56900000.0,"price_min":56900000.0,"price_varies":false,"tags":["khung1","soluong_78"],"template_suffix":null,"title":"Son Dưỡng Freshian Thuần Chay Làm Mềm Môi Sensual Vegan Lip Balm 3.3g","type":"Trang điểm","url":"/products/son-duong-freshian-thuan-chay-lam-mem-moi-sensual-vegan-lip-balm-3-3g","pagetitle":"Son Dưỡng Freshian Thuần Chay Làm Mềm Môi Sensual Vegan Lip Balm 3.3g","metadescription":"Son dưỡng Freshian Sensual Vegan Lip Balm được sản xuất theo công thức thuần chay, đã được Hiệp hội Thuần Chay Hàn Quốc chứng nhận. Sản phẩm chứa công thức siêu dưỡng ẩm, chủ yếu là bơ hạt mỡ giúp cấp ẩm lên đến 6 giờ, mang lại đôi môi mềm mại, ngừa môi nứt nẻ, khô sần.Với kết cấu mềm như bơ tan chảy khi thoa lên môi s","variants":[{"id":1164002487,"barcode":null,"available":true,"price":56900000.0,"sku":null,"option1":"02 Affection","option2":"","option3":"","options":["02 Affection"],"inventory_quantity":11.0,"old_inventory_quantity":11.0,"title":"02 Affection","weight":0.0,"compare_at_price":0.0,"inventory_management":"mrweb","inventory_policy":"continue","selected":false,"url":null,"featured_image":{"id":1656077205,"created_at":"0001-01-01T00:00:00","position":3,"product_id":1072345126,"updated_at":"0001-01-01T00:00:00","src":"/assets/cdn.hstatic.net/products/200001097946/8fa27cef-e577-47e1-81ab-7e649715_e0e856956c854509a3407fe1ed2fa139.webp","variant_ids":[1164002487]}},{"id":1164002488,"barcode":null,"available":true,"price":56900000.0,"sku":null,"option1":"04 Tenderness","option2":"","option3":"","options":["04 Tenderness"],"inventory_quantity":12.0,"old_inventory_quantity":12.0,"title":"04 Tenderness","weight":0.0,"compare_at_price":0.0,"inventory_management":"mrweb","inventory_policy":"continue","selected":false,"url":null,"featured_image":{"id":1656077206,"created_at":"0001-01-01T00:00:00","position":4,"product_id":1072345126,"updated_at":"0001-01-01T00:00:00","src":"/assets/cdn.hstatic.net/products/200001097946/42982620-fc34-4881-b156-7f22dae9_ac05f48fd3544b91b0b2b65d98cb0b26.webp","variant_ids":[1164002488]}},{"id":1164002489,"barcode":null,"available":true,"price":56900000.0,"sku":null,"option1":"05 Joy","option2":"","option3":"","options":["05 Joy"],"inventory_quantity":13.0,"old_inventory_quantity":13.0,"title":"05 Joy","weight":0.0,"compare_at_price":0.0,"inventory_management":"mrweb","inventory_policy":"continue","selected":false,"url":null,"featured_image":{"id":1656077210,"created_at":"0001-01-01T00:00:00","position":5,"product_id":1072345126,"updated_at":"0001-01-01T00:00:00","src":"/assets/cdn.hstatic.net/products/200001097946/1d13bcd6-f39a-49b9-91f7-d2ab3e47_625a60402ff24057901886a3fb8060ef.webp","variant_ids":[1164002489]}},{"id":1164002490,"barcode":null,"available":true,"price":56900000.0,"sku":null,"option1":"06 Lust","option2":"","option3":"","options":["06 Lust"],"inventory_quantity":14.0,"old_inventory_quantity":14.0,"title":"06 Lust","weight":0.0,"compare_at_price":0.0,"inventory_management":"mrweb","inventory_policy":"continue","selected":false,"url":null,"featured_image":{"id":1656077209,"created_at":"0001-01-01T00:00:00","position":6,"product_id":1072345126,"updated_at":"0001-01-01T00:00:00","src":"/assets/cdn.hstatic.net/products/200001097946/a8b276ba-09d0-4434-aca3-aa096911_cb3a0c506ff64163b44c0664c512c064.webp","variant_ids":[1164002490]}}],"vendor":"FRESHIAN","published_at":"2026-01-02T02:42:17.416Z","created_at":"2026-01-02T02:44:56.977Z","not_allow_promotion":false},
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



