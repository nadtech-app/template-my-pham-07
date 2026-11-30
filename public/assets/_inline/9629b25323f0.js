
$(document).on('click', '.add_to_cart_detail', function(e) {	
	e.preventDefault();		

	var $this = $(this);
	var form = $this.parents('form');	
 
	$.ajax({
		type: 'POST',
		url: '/cart/add.js',
		async: false,
		data: form.serialize(),
		dataType: 'json',
		error: addToCartFail,
		beforeSend: function() {  
		},
		success: addToCartSuccess,
		cache: false
	});
});
var GLOBAL = {
	common : {
		init: function(){
			$('.add_to_cart').bind( 'click', addToCart );
		}
	},
	templateIndex : {
		init: function(){
		}
	},
	templateProduct : {
		init: function(){
		}
	},
	templateCart : {
		init: function(){
		}
	}
}
var UTIL = {
	fire : function(func,funcname, args){
		var namespace = GLOBAL;
		funcname = (funcname === undefined) ? 'init' : funcname;
		if (func !== '' && namespace[func] && typeof namespace[func][funcname] == 'function'){
			namespace[func][funcname](args);
		}
	},

	loadEvents : function(){
		var bodyId = document.body.id;

		// hit up common first.
		UTIL.fire('common');

		// do all the classes too.
		$.each(document.body.className.split(/\s+/),function(i,classnm){
			UTIL.fire(classnm);
			UTIL.fire(classnm,bodyId);
		});
	}

};
$(document).ready(UTIL.loadEvents);
Number.prototype.formatMoney = function(c, d, t){
	var n = this, 
		c = isNaN(c = Math.abs(c)) ? 2 : c, 
		d = d == undefined ? "." : d, 
		t = t == undefined ? "." : t, 
		s = n < 0 ? "-" : "", 
		i = parseInt(n = Math.abs(+n || 0).toFixed(c)) + "", 
		j = (j = i.length) > 3 ? j % 3 : 0;
	return s + (j ? i.substr(0, j) + t : "") + i.substr(j).replace(/(\d{3})(?=\d)/g, "$1" + t) + (c ? d + Math.abs(n - i).toFixed(c).slice(2) : "");
};
function addToCart(e){
	if (typeof e !== 'undefined') e.preventDefault();
	var $this = $(this);
	var form = $this.parents('form');		
	$.ajax({
		type: 'POST',
		url: '/cart/add.js',
		async: false,
		data: form.serialize(),
		dataType: 'json',
		error: addToCartFail,
		beforeSend: function() {  
		},
		success: addToCartSuccess,
		cache: false
	});
}
function addToCartSuccess (jqXHR, textStatus, errorThrown){
	$.ajax({
		type: 'GET',
		url: '/cart.js',
		async: false,
		cache: false,
		dataType: 'json',
		success: function (cart){
		MrWeb.updateCartFromForm(cart, '');
       $('body').append(`
            <div id="add-to-cart-notice" style="
                position: fixed;
                top: 50%; left: 50%;
                transform: translate(-50%, -50%) scale(0.8);
                background: #fff;
                color: #333;
                padding: 40px 60px;
                border-radius: 14px;
                border: 2px solid #15b088;
                z-index: 9999;
                box-shadow: 0 8px 30px rgba(0,0,0,0.2);
                font-size: 24px;
                opacity:0;
                transition: all 0.4s ease;
                text-align: center;
            ">
                <div class="notice-icon" style="
                    margin-bottom:20px;
                    display:inline-block;
                    transform: scale(0.2);
                    opacity: 0;
                    transition: all 0.4s ease;
                ">
                    <svg xmlns="http://www.w3.org/2000/svg" width="300" height="300" viewBox="0 0 24 24" fill="none" stroke="#15b088" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round">
                      <circle cx="12" cy="12" r="10"></circle>
                      <polyline points="9 12 12 15 17 9"></polyline>
                    </svg>
                </div>
                <div class="notice-text">
                    Đã thêm vào giỏ hàng
                </div>
            </div>
        `);
      var notice = $('#add-to-cart-notice');
    var icon = notice.find('.notice-icon');

    // Reset trạng thái ban đầu
    notice.css({opacity:0, transform:'translate(-50%, -50%) scale(0.8)'}).show();
    icon.css({transform:'scale(0.2)', opacity:0});

    // Hiện thông báo
    setTimeout(function(){
        notice.css({opacity:1, transform:'translate(-50%, -50%) scale(1)'});
    }, 10);

    // Tạo hiệu ứng tick (phóng to & fade in)
    setTimeout(function(){
        icon.css({transform:'scale(1)', opacity:1});
    }, 200);

    // Sau 2s tắt
    setTimeout(function(){
        notice.css({opacity:0, transform:'translate(-50%, -50%) scale(0.8)'});
    }, 2000);

    setTimeout(function(){
        notice.hide();
    }, 2500);
      // Sau 2.5s xóa hẳn khỏi DOM
    setTimeout(function(){
        notice.remove();
    }, 2500);
		}
	});
	var url_product = jqXHR['url'];
	var class_id = jqXHR['product_id'];
	var name = jqXHR['title'];
	var textDisplay = ('<i style="margin-right:5px; color:red; font-size:13px;" class="fa fa-check" aria-hidden="true"></i>Sản phẩm vừa thêm vào giỏ hàng');
	var id = jqXHR['variant_id'];
	if( jqXHR['image'] != null){
		var src = MrWeb.resizeImage(jqXHR['image'], 'medium');
	}else{
		var src = "/assets/theme.hstatic.net/1000343108/1000435493/14/noimage.webp";
	}
	var dataList = $(".item-name a").map(function() {
		var plus = $(this).text();
		return plus;
	}).get();
	$('.title-popup-cart .cart-popup-name').html('<a href="'+ url_product +'"style="color:red;" title="'+name+'">'+ name + '</a> ');
	var nameid = dataList,
		found = $.inArray(name, nameid);
	var textfind = found;
	$(".item-info > p:contains("+id+")").html('<span class="add_sus" style="color:#898989;"><i style="margin-right:5px; color:red; font-size:13px;" class="fa fa-check" aria-hidden="true"></i>Sản phẩm vừa thêm!</span>');
	var windowW = $(window).width();
	if(windowW > 768){				
    
	}else{
		$('#myModal').html('');
		var $popupMobile = '<div class="modal-dialog"><div class="modal-content"><div class="modal-header">'
		+ '<button type="button" class="close" data-dismiss="modal" aria-label="Close" style="position: relative; z-index: 9;"><span aria-hidden="true">×</span></button>'
		+ '<h4 class="modal-title" style="line-height:44px;"><span><i class="fa fa-check" aria-hidden="true"></i></span>Thêm vào giỏ hàng thành công</h4></div>'
		+ '<div class="modal-body"><div class="media"><div class="media-left"><div class="thumb-1x1">'
		+ '<img width="70px" src="'+ MrWeb.resizeImage(jqXHR['image'], 'small') +'" alt="'+ jqXHR['title'] +'"></div></div>'
		+ '<div class="media-body"><div class="product-title">'+ jqXHR['name'] +'</div>'
		+ '<div class="product-new-price"><span>' + (jqXHR['price']).formatMoney(0) + ' đ</span></div></div></div>'
		+ '<button class="btn btn-block btn-outline-red" data-dismiss="modal">Tiếp tục mua hàng</button>'
		+ '<a href="/checkout" class="btn btn-block btn-red">Tiến hành thanh toán »</a></div></div></div>';
		$('#myModal').html($popupMobile);
		$('#myModal').modal();
		clearTimeout($('#myModal').data('hideInterval'));
	}
}
function addToCartFail(jqXHR, textStatus, errorThrown){
	var response = $.parseJSON(jqXHR.responseText);
	var $info = '<div class="error">'+ response.description +'</div>';
}
$(document).on('click', ".remove-item-cart", function () {
	var variantId = $(this).attr('data-id');
	removeItemCart(variantId);
});
$(document).on('click', ".items-count", function () {
	$(this).parent().children('.items-count').prop('disabled', true);
	var thisBtn = $(this);
	var variantId = $(this).parent().find('.variantID').val();
	var qty =  $(this).parent().children('.number-sidebar').val();
var note = $(this).parent().find('.variantnote').val();
		updateQuantity(qty, variantId, note);
});
$(document).on('change', ".number-sidebar", function () {
	var variantId = $(this).parent().children('.variantID').val();
  var note = $(this).parent().find('.variantnote').val();
	var qty =  $(this).val();
	updateQuantity(qty, variantId, note); 
});
  
function updateQuantity(qty, variantId){
    var note = $('.productid-'+variantId).find('.variantnote').val() || '';
    $.ajax({
        type: 'POST',
        url: '/cart/change.js',
        data: {
            id: variantId,
            quantity: qty,
            properties: {'Ghi Chú': note} // gửi lại note mỗi lần
        },
        dataType: 'json',
        success: function(cart){
            MrWeb.onCartUpdateClick(cart, variantId);
        }
    });
}
function removeItemCart (variantId){
	var variantIdRemove = variantId;
	$.ajax({
		type: "POST",
		url: "/cart/change.js",
		data:  'quantity=0&id='+variantId,
		dataType: "json",
		success: function (cart, variantId) {
			MrWeb.onCartRemoveClick(cart, variantIdRemove);
			$('.productid-'+variantIdRemove).remove();
			if($('.tbody-popup>div').length == '0' ){
        $('.section_coupon').addClass('d-none');
	$('.shopping-cart').html('<div class="cart-empty">'
					   + '<img src="/assets/theme.hstatic.net/1000343108/1000435493/14/empty-bags.webp" class="img-responsive center-block" alt="Giỏ hàng trống" />'
					   + '<div class="btn-cart-empty">'
					   + '<a class="btn btn-default" href="/" title="Tiếp tục mua sắm">Tiếp tục mua sắm</a>'
					   + '</div>'
					   + '</div>');
        
			}
			if($('.list-item-cart>li').length == '0' ){
				$('.mini-products-list').html('<div class="no-item"><p>Không có sản phẩm nào trong giỏ hàng.</p></div>');
			}
			if($('.cart_page_mobile>div').length == '0' ){
				$('.cart_page_mobile').remove();
				$('.header-cart-price').remove();
				$('.header-cart').remove();
				jQuery('<div class="cart-empty">'
					   + '<img src="/assets/theme.hstatic.net/1000343108/1000435493/14/empty-bags.webp" class="img-responsive center-block" alt="Giỏ hàng trống" />'
					   + '<div class="btn-cart-empty">'
					   + '<a class="btn btn-default" href="/" title="Tiếp tục mua sắm">Tiếp tục mua sắm</a>'
					   + '</div>'
					   + '</div>').appendTo('.header-cart-content');
			}
			if($('.cart-tbody>div').length == '0' ){
				$('.bg-cart-page').remove();
				$('.bg-cart-page-mobile').remove();
				jQuery('<div class="bg-cart-page" style="min-height: auto"><p>Không có sản phẩm nào trong giỏ hàng. Quay lại <a href="/">cửa hàng</a> để tiếp tục mua sắm.</p></div>').appendTo('.cart');
			}
			if($('.cart-tbody>div').length == '0' ){
				$('.bg-cart-page').remove();
				$('.bg-cart-page-mobile').remove();
				$('.cart_des_page').remove();
				jQuery('<div class="cart-empty">'
					   + '<img src="/assets/theme.hstatic.net/1000343108/1000435493/14/empty-bags.webp" class="img-responsive center-block" alt="Giỏ hàng trống" />'
					   + '<div class="btn-cart-empty">'
					   + '<a class="btn btn-default" href="/" title="Tiếp tục mua sắms">Tiếp tục lựa chọn</a>'
					   + '</div>'
					   + '</div>').appendTo('.cart_desktop_page');
			}
		},
		error: function (variantId, r) {
			MrWeb.onError(variantId, r)
		}
	})
}
	MrWeb.updateCartFromForm = function(cart, cart_summary_id, cart_count_id) {
   
		if ((typeof cart_summary_id) === 'string') {
			var cart_summary = jQuery(cart_summary_id);
      
			if (cart_summary.length) {
          
				// Start from scratch.
				cart_summary.empty();
				// Pull it all out.        
				jQuery.each(cart, function(key, value) {
         
					if (key === 'items') {

						var table = jQuery(cart_summary_id);   
             
						if (value.length) {   
            
							jQuery('<ul class="list-item-cart"></ul>').appendTo(table);
							jQuery.each(value, function(i, item) {	

								var src = item.image;
								if(src == null){
									src = "/assets/theme.hstatic.net/1000343108/1000435493/14/noimage.webp";
								}
								var buttonQty = "";
								if(item.quantity == '1'){
									buttonQty = 'disabled';
								}else{
									buttonQty = '';
								}
                var ordernote = item.properties['Ghi Chú'] || "Không có ghi chú món ăn";
								jQuery('<li class="item productid-' + item.variant_id +'"><a class="product-image" href="' + item.url + '" title="' + item.name + '">'
                        + '<p class="variant_note">'+ordernote+'</p>'
									   + '<img alt="'+  item.name  + '" src="' + src +  '"width="'+ '80' +'"\></a>'
									   + '<div class="detail-item"><div class="product-details"> <a href="javascript:;" data-id="'+ item.variant_id +'" title="Xóa" class="remove-item-cart fa fa-remove">&nbsp;</a>'
									   + '<p class="product-name"> <a href="' + item.url + '" title="' + item.name + '">' + item.name + '</a></p></div>'
                        + '<input class="variantnote" type="hidden" name="note" value="'+ ordernote +'">'
									   + '<div class="product-details-bottom"><span class="price">' + MrWeb.formatMoney(item.price, "{{amount}}₫") + '</span>'
									   + '<div class="quantity-select"><input class="variantID" type="hidden" name="variantId" value="'+ item.variant_id +'"><button onClick="var result = document.getElementById(\'qty'+ item.variant_id +'\'); var qty'+ item.variant_id +' = result.value; if( !isNaN( qty'+ item.variant_id +' ) &amp;&amp; qty'+ item.variant_id +' &gt; 1 ) result.value--;return false;" class="reduced items-count btn-minus" ' + buttonQty + ' type="button">–</button><input type="text" maxlength="12" min="1" onchange="if(this.value == 0)this.value=1;" class="input-text number-sidebar qty'+ item.variant_id +'" id="qty'+ item.variant_id +'" name="Lines" id="updates_'+ item.variant_id +'" size="4" value="'+ item.quantity +'"><button onClick="var result = document.getElementById(\'qty'+ item.variant_id +'\'); var qty'+ item.variant_id +' = result.value; if( !isNaN( qty'+ item.variant_id +' )) result.value++;return false;" class="increase items-count btn-plus" type="button">+</button></div></div></li>').appendTo(table.children('.list-item-cart'));
							}); 
							jQuery('<div><div class="top-subtotal">Tổng cộng: <span class="price">' + MrWeb.formatMoney(cart.total_price, "{{amount}}₫") + '</span></div></div>').appendTo(table);
							jQuery('<div><div class="actions"><a href="/checkout" class="btn btn-gray btn-checkout"><span>Thanh toán</span></a><a href="/cart" class="view-cart btn btn-white margin-left-5"><span>Giỏ hàng</span></a></div></div>').appendTo(table);
						}
						else {
							jQuery('<div class="no-item"><p>Không có sản phẩm nào trong giỏ hàng.</p></div>').appendTo(table);

						}
					}
				});
			}
		}
		updateCartDesc(cart);
		var numInput = document.querySelector('#cart-sidebar input.input-text');
		if (numInput != null){
			// Listen for input event on numInput.
			numInput.addEventListener('input', function(){
				// Let's match only digits.
				var num = this.value.match(/^\d+$/);
				if (num == 0) {
					// If we have no match, value will be empty.
					this.value = 1;
				}
				if (num === null) {
					// If we have no match, value will be empty.
					this.value = "";
				}
			}, false)
		}
	}

	MrWeb.updateCartPageForm = function(cart, cart_summary_id, cart_count_id) {
   
		if ((typeof cart_summary_id) === 'string') {
			var cart_summary = jQuery(cart_summary_id);
      
			if (cart_summary.length) {
				// Start from scratch.
				cart_summary.empty();
				// Pull it all out.      
         
				jQuery.each(cart, function(key, value) {
         
					if (key === 'items') {
             
						var table = jQuery(cart_summary_id);           
						if (value.length) {  

							var pageCart = '<div class="cart page_cart cart_des_page hidden-xs-down row">'
							+ '<div class="col-lg-8 col-12">'
							+ '<div class="cart-tbody">'
							+ '</div>'
							+ '</div>'
							+ '</div>';
            
							var pageCartCheckout = '<div class="col-lg-4 col-12 cart-collaterals cart_submit">'
							+ '<div id="right-affix">'
							+ '<div class="each-row">'
							+ '<div class="box-style fee">'
						
							+ '<div class="box-style fee">'
             
							+ '<div class="total2 clearfix">'
							+ '<span class="text-label">Tổng tiền: </span>'
							+ '<div class="amount">'
							+ '<p><strong class="totals_price">6</strong></p>'
                  
                  + ' <div class="free-ship d-none">'
	+ '<div class=" thump-check ">'

	+ '	<div class="check-bar1"></div>'
	+ '</div>'
	+ '<div class="check-bar"></div>'
+ '</div>'
                    
                	+ '<span>Phí vận chuyển sẽ được tính ở trang thanh toán.</span>'
                + '<p>Bạn cũng có thể nhập mã giảm giá ở trang thanh toán.</p>'
							+ '</div></div></div>'
							+ '<button class="button btn-proceed-checkout btn btn-large btn-block btn-danger btn-checkout" title="Thanh toán ngay" type="button" onclick="window.location.href=\'/checkout\'">Thanh toán ngay</button>'
							+ '</div></div></div>';
							jQuery(pageCart).appendTo(table);
							jQuery.each(value, function(i, item) {
                  
								var buttonQty = "";
								if(item.quantity == '1'){
									buttonQty = 'disabled';
								}else{
									buttonQty = '';
								}
                	var ordernote = item.properties['Ghi Chú'] || "Không có ghi chú món ăn";
               
               
								if( item.image =="null" || item.image =='' || item.image ==null){
									var link_img1 = '/assets/theme.hstatic.net/1000343108/1000435493/14/noimage.webp';
                 
								} else{
                  var link_img1 = MrWeb.resizeImage(item.image, 'large');
                }
                if(item.variant_title == 'Default Title'){
                  var variant_title = '';
                }else{
                  var variant_title = item.variant_title;
                }
								var pageCartItem = '<div class="item-pro-cart"><div class="row shopping-cart-item productid-' + item.variant_id +'">'
								+ '<div class="col-3 col-lg-2 img-thumnail-custom">'
								+ '<p class="image">'
								+ '<img class="img-responsive" src="' + link_img1 +  '" alt="' + item.title + '" />'
								+ '</p>'
								+ '</div>'
								+ '<div class="col-9 col-lg-10">'
								+ '<div class="box-info-product">'
								+ '<p class="name">'
								+ '<a href="' + item.url + '" title="' + item.title + '" target="_blank">' + item.title + '</a>'
								+ '</p>'
                 
								+ '<p class="seller-by">' + variant_title + '</p>'
								+ '<p class="action">'
								+ '<a href="javascript:;" class="btn btn-link btn-item-delete remove-item-cart" data-id="'+ item.variant_id +'">Xóa</a>'
								+ '</p>'
								+ '</div>'
								+ '<div class="box-price">'
								+ '<p class="price">' + MrWeb.formatMoney(item.price, "{{amount}}₫") + '</p>'
								+ '</div>'
								+ '<div class="quantity-block">'
								+ '<div class="input-group bootstrap-touchspin">'
								+ '<div class="input-group-btn">'
                   + '<input class="variantnote" type="hidden" name="note" value="'+ ordernote +'">'
								+ '<input class="variantID" type="hidden" name="variantId" value="'+ item.variant_id +'">'
								+ '<button onClick="var result = document.getElementById(\'qtyItem'+ item.variant_id +'\'); var qtyItem'+ item.variant_id +' = result.value; if( !isNaN( qtyItem'+ item.variant_id +' ) &amp;&amp; qtyItem'+ item.variant_id +' &gt; 1 ) result.value--;return false;" ' + buttonQty + ' class="reduced_pop items-count btn-minus btn btn-default bootstrap-touchspin-down" type="button">–</button>'
								+ '<input type="text" onchange="if(this.value == 0)this.value=1;" maxlength="12" min="1" class="form-control quantity-r2 quantity js-quantity-product input-text number-sidebar input_pop input_pop qtyItem'+ item.variant_id +'" id="qtyItem'+ item.variant_id +'" name="Lines" id="updates_'+ item.variant_id +'" size="4" value="'+ item.quantity +'">'
																+ '<button onClick="var result = document.getElementById(\'qtyItem'+ item.variant_id +'\'); var qtyItem'+ item.variant_id +' = result.value; if( !isNaN( qtyItem'+ item.variant_id +' )) result.value++;return false;" class="increase_pop items-count btn-plus btn btn-default bootstrap-touchspin-up" type="button">+</button>'

                  + '</div>'
								+ '</div>'
								+ '</div>'
								+ '</div>'
                  + '</div>'
								+ '</div>';
								jQuery(pageCartItem).appendTo(table.find('.cart-tbody'));
								
							
							}); 
							jQuery(pageCartCheckout).appendTo(table.children('.cart'));
						}else {
							jQuery('<p class="hidden-xs-down">Không có sản phẩm nào trong giỏ hàng. Quay lại <a href="/" style="color:;">cửa hàng</a> để tiếp tục mua sắm.</p>').appendTo(table);
							jQuery('.cart_desktop_page').css('min-height', 'auto');
						}
					}
				});
			}
		}
		updateCartDesc(cart);
		jQuery('#wait').hide();
	}
	MrWeb.updateCartPopupForm = function(cart, cart_summary_id, cart_count_id) {

		if ((typeof cart_summary_id) === 'string') {
			var cart_summary = jQuery(cart_summary_id);
			if (cart_summary.length) {
				// Start from scratch.
				cart_summary.empty();
				// Pull it all out.        
				jQuery.each(cart, function(key, value) {
					if (key === 'items') {
						var table = jQuery(cart_summary_id);           
						if (value.length) { 
							jQuery.each(value, function(i, item) {
								var link_img1 = MrWeb.resizeImage(item.image, 'small');
								if(link_img1=="null" || link_img1 =='' || link_img1 ==null){
									link_img1 = '/assets/theme.hstatic.net/1000343108/1000435493/14/noimage.webp';
								}
								var buttonQty = "";
								if(item.quantity == '1'){
									buttonQty = 'disabled';
								}else{
									buttonQty = '';
								}
               var ordernote = item.properties['Ghi Chú'] || "Không có ghi chú món ăn";
								var pageCartItem = '<div class="item-popup productid-' + item.variant_id +'"><div style="width: 55%;" class="text-left"><div class="item-image">'
								+ '<a class="product-image" href="' + item.url + '" title="' + item.name + '"><img alt="'+  item.title  + '" src="' + link_img1 +  '"width="'+ '80' +'"\></a>'
								+ '</div><div class="item-info"><p class="item-name"><a href="' + item.url + '" title="' + item.title + '">' + item.title + '</a></p>'
								+ '<p class="variant-title-popup">' + item.variant_title + '</span>'
								+ '<p class="item-remove"><a href="javascript:;" class="remove-item-cart" title="Xóa" data-id="'+ item.variant_id +'"><i class="fa fa-close"></i> Bỏ sản phẩm</a></p><p class="addpass" style="color:#fff;">'+ item.variant_id +'</p></div></div>'
								+ '<div style="width: 15%;" class="text-right"><div class="item-price"><span class="price">' + MrWeb.formatMoney(item.price, "{{amount}}₫") + '</span>'
								+ '</div></div><div style="width: 15%;" class="text-center"><input class="variantID" type="hidden" name="variantId" value="'+ item.variant_id +'">'
                  + '<input class="variantnote" type="hidden" name="note" value="'+ ordernote +'">'
								+ '<button onClick="var result = document.getElementById(\'qtyItem'+ item.variant_id +'\'); var qtyItem'+ item.variant_id +' = result.value; if( !isNaN( qtyItem'+ item.variant_id +' ) &amp;&amp; qtyItem'+ item.variant_id +' &gt; 1 ) result.value--;return false;" ' + buttonQty + ' class="reduced items-count btn-minus" type="button">–</button>'
								+ '<input type="text" maxlength="12" min="0" class="input-text number-sidebar qtyItem'+ item.variant_id +'" id="qtyItem'+ item.variant_id +'" name="Lines" id="updates_'+ item.variant_id +'" size="4" value="'+ item.quantity +'">'
								+ '<button onClick="var result = document.getElementById(\'qtyItem'+ item.variant_id +'\'); var qtyItem'+ item.variant_id +' = result.value; if( !isNaN( qtyItem'+ item.variant_id +' )) result.value++;return false;" class="increase items-count btn-plus" type="button">+</button></div>'
								+ '<div style="width: 15%;" class="text-right"><span class="cart-price"> <span class="price">'+ MrWeb.formatMoney(item.price * item.quantity, "{{amount}}₫") +'</span> </span></div></div>';
								jQuery(pageCartItem).prependTo(table);
								if(item.variant_title == 'Default Title'){
									$('.variant-title-popup').hide();
								}
								$('.link_product').text();
							}); 
						}
					}
				});
			}
		}
		jQuery('.total-price').html(MrWeb.formatMoney(cart.total_price, "{{amount}}₫"));
		updateCartDesc(cart);
	}
	MrWeb.updateCartPageFormMobile = function(cart, cart_summary_id, cart_count_id) {
		if ((typeof cart_summary_id) === 'string') {
			var cart_summary = jQuery(cart_summary_id);
			if (cart_summary.length) {
				// Start from scratch.
				cart_summary.empty();
				// Pull it all out.        
				jQuery.each(cart, function(key, value) {
					if (key === 'items') {

						var table = jQuery(cart_summary_id);           
						if (value.length) {   
							jQuery('<div class="cart_page_mobile content-product-list"></div>').appendTo(table);
							jQuery.each(value, function(i, item) {
								if( item.image != null){
									var src = MrWeb.resizeImage(item.image, 'small');
								}else{
									var src = "/assets/theme.hstatic.net/1000343108/1000435493/14/noimage.webp";
								}
								jQuery('<div class="item-product item productid-' + item.variant_id +' "><div class="item-product-cart-mobile"><a href="' + item.url + '">	<a class="product-images1" href=""  title="' + item.title + '"><img width="80" height="150" alt="" src="' + src +  '" alt="' + item.title + '"></a></a></div>'
									   + '<div class="title-product-cart-mobile"><h3><a href="' + item.url + '" title="' + item.title + '">' + item.title + '</a></h3><p>Giá: <span>' + MrWeb.formatMoney(item.price, "{{amount}}₫") + '</span></p></div>'
									   + '<div class="select-item-qty-mobile"><div class="txt_center">'
									   + '<input class="variantID" type="hidden" name="variantId" value="'+ item.variant_id +'"><button onClick="var result = document.getElementById(\'qtyMobile'+ item.variant_id +'\'); var qtyMobile'+ item.variant_id +' = result.value; if( !isNaN( qtyMobile'+ item.variant_id +' ) &amp;&amp; qtyMobile'+ item.variant_id +' &gt; 1 ) result.value--;return false;" class="reduced items-count btn-minus" type="button">–</button><input type="text" maxlength="12" min="0" class="input-text number-sidebar qtyMobile'+ item.variant_id +'" id="qtyMobile'+ item.variant_id +'" name="Lines" id="updates_'+ item.variant_id +'" size="4" value="'+ item.quantity +'"><button onClick="var result = document.getElementById(\'qtyMobile'+ item.variant_id +'\'); var qtyMobile'+ item.variant_id +' = result.value; if( !isNaN( qtyMobile'+ item.variant_id +' )) result.value++;return false;" class="increase items-count btn-plus" type="button">+</button></div>'
									   + '<a class="button remove-item remove-item-cart" href="javascript:;" data-id="'+ item.variant_id +'">Xoá</a></div>').appendTo(table.children('.content-product-list'));

							});

							jQuery('<div class="header-cart-price" style=""><div class="title-cart "><h3 class="text-xs-left">Tổng tiền</h3><a class="text-xs-right totals_price_mobile">' + MrWeb.formatMoney(cart.total_price, "{{amount}}₫") + '</a></div>'
								   + '<div class="checkout"><button class="btn-proceed-checkout-mobile" title="Thanh toán ngay" type="button" onclick="window.location.href=\'/checkout\'">'
								   + '<span>Thanh toán ngay</span></button></div>'
								   + '<button class="btn btn-proceed-continues-mobile" title="Tiếp tục mua hàng" type="button" onclick="window.location.href=\'/collections/all\'">Tiếp tục mua hàng</button>'
								   +'</div>').appendTo(table);
						}

					}
				});
			}
		}
		updateCartDesc(cart);
	}


	function updateCartDesc(data){
    
		var $cartPrice = MrWeb.formatMoney(data.total_price, "{{amount}}₫"),
			$cartMobile = $('#header .cart-mobile .quantity-product'),
			$cartDesktop = $('.cart-value'),
			$cartDesktopList = $('.cart-counter-list'),
			$cartPopup = $('.cart-popup-count');
      
if(data.item_count > 0){
  $('.free-ship').removeClass('d-none');
} else{
  $('.free-ship').addClass('d-none');
}
        

    var priceCheck = data.total_price / 100;
			check_price = 1000000,
			check = priceCheck / check_price * 100,
			money = check_price  - priceCheck;
moneyEnd = money * 100;
if(check > 100){
			check = 100;
			$('.check-bar').html('<b>Đã được miễn phí vận chuyển</b>');
		} else{
			$('.check-bar').html('Mua thêm <b>' + MrWeb.formatMoney(moneyEnd, "{{amount}}₫") + '</b> để được miễn phí vẫn chuyển');
		}
		
		$('.check-bar1').css('width',check+'%');
    
		switch(data.item_count){
			case 0:
				$cartMobile.text('0');
				$cartDesktop.text('0');
				$cartDesktopList.text('0');
				$cartPopup.text('0');

				break;
			case 1:
				$cartMobile.text('1');
				$cartDesktop.text('1');
				$cartDesktopList.text('1');
				$cartPopup.text('1');

				break;
			default:
				$cartMobile.text(data.item_count);
				$cartDesktop.text(data.item_count);
				$cartDesktopList.text(data.item_count);
				$cartPopup.text(data.item_count);

				break;
		}
		$('.top-cart-content .top-subtotal .price, aside.sidebar .block-cart .subtotal .price, .popup-total .total-price').html($cartPrice);
		$('.popup-total .total-price').html($cartPrice);
		$('.cart-collaterals .totals_price').html($cartPrice);
		$('.header-cart-price .totals_price_mobile').html($cartPrice);
		$('.cartCount, .cart-products-count').html(data.item_count);
	}

	MrWeb.onCartUpdate = function(cart) {
		MrWeb.updateCartFromForm(cart, '.mini-products-list');
		MrWeb.updateCartPopupForm(cart, '#popup-cart-desktop .tbody-popup');
		
		MrWeb.updateCartPageFormMobile(cart, '.cart-mobile .header-cart-content');
		 MrWeb.updateCartPageForm(cart, '.cart_desktop_page');
		 
		 };
		 MrWeb.onCartUpdateClick = function(cart, variantId) {

			 jQuery.each(cart, function(key, value) {
				 if (key === 'items') {    
					 jQuery.each(value, function(i, item) {	
						 if(item.variant_id == variantId){
							 $('.productid-'+variantId).find('.cart-price span.price').html(MrWeb.formatMoney(item.price * item.quantity, "{{amount}}₫"));
							 $('.productid-'+variantId).find('.items-count').prop("disabled", false);
							 $('.productid-'+variantId).find('.number-sidebar').prop("disabled", false);
							 $('.productid-'+variantId +' .number-sidebar').val(item.quantity);
							 if(item.quantity == '1'){
								 $('.productid-'+variantId).find('.items-count.btn-minus').prop("disabled", true);
							 }
						 }
					 }); 
				 }
			 });
			 updateCartDesc(cart);
		 }
		 MrWeb.onCartRemoveClick = function(cart, variantId) {

			 jQuery.each(cart, function(key, value) {
				 if (key === 'items') {    
					 jQuery.each(value, function(i, item) {	
						 if(item.variant_id == variantId){
							 $('.productid-'+variantId).remove();
						 }
					 });  
				 }
			 });
			 updateCartDesc(cart);
		 }
		 $(window).ready(function(){
			 $.ajax({
				 type: 'GET',
				 url: '/cart.js',
				 async: false,
				 cache: false,
				 dataType: 'json',
				 success: function (cart){
					 MrWeb.updateCartFromForm(cart, '.mini-products-list');
					 MrWeb.updateCartPopupForm(cart, '#popup-cart-desktop .tbody-popup'); 
					 
					 MrWeb.updateCartPageFormMobile(cart, '.cart-mobile .header-cart-content');
					  MrWeb.updateCartPageForm(cart, '.cart_desktop_page #shopping-cart');   
					  
					  }
					 });
				 });

