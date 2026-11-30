
  	var query = "", total_page = 0, total_product = 0, cur_page = 1, str = "", sortByPicked = '';	
  	jQuery(document).ready(function(){
  		sortby();
  		jQuery('.sort-by li').click(function(){
  			hasChangeSort = true;
  			if($(this).hasClass('active')){}
  			else{
  				var defaultSort = $(this).find('span').data('value');
  				$('.sort-by li').removeClass('active');
  				$('.checkbox-sortby li').removeClass('active');
  				$(this).addClass('active');
  				$('.checkbox-sortby li span[data-value="'+ defaultSort +'"]').parent().addClass('active');
  				Stringfilter();			
  			}
  		})
  		jQuery('.checkbox-sortby li').click(function(){
  			if($(this).hasClass('active')){}
  			else{
  				$('.checkbox-sortby li').removeClass('active');
  				$(this).addClass('active');	
  			}
  		})
  		jQuery('.checkbox-list li > input').click(function(){
  			jQuery(this).parent().toggleClass('active');	
  			Stringfilter();	
  			var indexTitle = jQuery(this).parents('.filter_group').index();
  			if (jQuery(this).parents('.filter_group').find('li.active').length > 0 ){
  				var textFilter = [];
  				jQuery(this).parents('.filter_group').find('li.active').each(function(){
  					var textVal = $(this).find('label').html();
  					textFilter.push(textVal);
  				});
  				//console.log(textFilter)
  				$('.filter_tags:eq('+indexTitle+') b').html(textFilter.join(',')).parent().addClass('opened');
  				if ($('.filter_tags:not(.filter_tags_remove_all).opened').length > 1 ){
  					$('.filter_tags_remove_all').addClass('opened');
  				}
  			}
  			else{
  				$('.filter_tags:eq('+indexTitle+') b').html('').parent().removeClass('opened');
  				$('.filter_tags_remove_all').removeClass('opened');
  			}

  			if($('.checkbox-list li.active').length == 0){
  				$('.btn-collection.btn_clear_filter').hide();
  			} else {
  				$('.btn-collection.btn_clear_filter').show();
  			}
  			//console.log($('.checkbox-list li.active').length)
  		});	
  		jQuery('.filter_tags_remove').click(function(){
  			$(this).parent().removeClass('opened').find('b').html();
  			var indexClick = $(this).parent().index();
  			$('.filter_group:eq('+indexClick+') li.active input').prop('checked', false);
  			$('.filter_group:eq('+indexClick+') li.active').removeClass('active');
  			if($('.filter_tags:not(.filter_tags_remove_all).opened').length == 1){
  				$('.filter_tags_remove_all').removeClass('opened');
  			}
  			if($('.checkbox-list li.active').length == 0){
  				LoadOrigin();
  				hasChangeSort = false;
  			}
  			else{
  				Stringfilter();
  			}
  		});
  		jQuery('.filter_tags_remove_all').click(function(){
  			$('.checkbox-list li.active input').prop('checked', false);
  			$('.checkbox-list li.active').removeClass('active');
  			$('.filter_tags b').html('').parent().removeClass('opened');
  			$('.filter_tags_remove_all').removeClass('opened');
  			hasChangeSort = false;
  			LoadOrigin();
  		});
  		jQuery('.btn_clear_filter').on("click",function(){
  			$('.checkbox-list li.active input').prop('checked', false);
  			$('.checkbox-list li.active').removeClass('active');
  			$('.filter_tags b').html('').parent().removeClass('opened');
  			$('.filter_tags_remove_all').removeClass('opened');
  			$('.btn-collection.btn_clear_filter').hide();
  			hasChangeSort = false;
  			LoadOrigin();	
  		});	
  		jQuery('#apply-btn-filter').on("click",function(){	
  			if($('.checkbox-list li.active').length == 0){
  				var dataSort = $('.checkbox-sortby li.active').find('span').data('value');
  				$('.sort-by li span[data-value="'+ dataSort +'"]').trigger('click');
  			}else{
  				Stringfilter();		
  			}
  			closeFilterMobile();	
  		});
  		jQuery('#clear-btn-filter').on("click",function(){
  			if($('.checkbox-list li.active').length == 0){
  				var originSort = $('.sort-by li.active').find('span').data('value');
  				$('.checkbox-sortby li').removeClass('active');
  				$('.checkbox-sortby li span[data-value="'+ originSort +'"]').parent().addClass('active');
  			}else{
  				$('.checkbox-list li.active input').prop('checked', false);
  				$('.checkbox-list li.active').removeClass('active');
  				$('.filter_tags b').html('').parent().removeClass('opened');
  				$('.filter_tags_remove_all').removeClass('opened');
  				hasChangeSort = false;
  				LoadOrigin();
  			}
  			closeFilterMobile();	
  		});	 
  		var Stringfilter = function(){ 
  			var q="", gia="",vendor="",type="",color="", size="", sortBy = "";
  			var handle_coll = $('#coll-handle').val();
  			var pathName = window.location.pathname;

        if (pathName.indexOf('vendors') > -1 && paramUrl.q) {
  handle_coll = '(vendor:product contains ' + paramUrl.q.replaceAll('-', ' ') + ')';
  }
  if (pathName.indexOf('types') > -1 && paramUrl.q) {
  handle_coll = '(product_type:' + paramUrl.q.replaceAll('-', ' ') + ')';
  }
  			var str_url = 'filter=';
  			q = "("+handle_coll;

  			jQuery('.filter-price ul.checkbox-list li.active').each(function(){
  				gia = gia + jQuery(this).find('input').data('price') + '||';
  			})
  			gia=gia.substring(0,gia.length -2);
  			if(gia != ""){
  				gia='('+gia+')';
  				q+='&&'+gia;
  			}

  			jQuery('.filter-brand ul.checkbox-list li.active').each(function(){
  				vendor = vendor + jQuery(this).find('input').data('vendor') + '||';
  			})
  			vendor=vendor.substring(0,vendor.length -2);
  			if(vendor != ""){
  				vendor='('+vendor+')';
  				q+='&&'+vendor;
  			}

          			jQuery('.filter-type ul.checkbox-list li.active').each(function(){
  var val = jQuery(this).find('input').data('type');
                    console.log('type:', val);
  type += val + '||';
  });
  			type=type.substring(0,type.length -2);
  			if(type != ""){
  				type='('+type+')';
  				q+='&&'+type;
  			}

  			jQuery('.filter-color ul.checkbox-list li.active').each(function(){
  				color = color + jQuery(this).find('input').data('color') + '||';
  				//size2 = size2 + jQuery(this).data('s') + '--';
  			})
  			color=color.substring(0,color.length -2);
  			if(color != ""){
  				color='('+color+')';
  				q+='&&'+color;
  			}
  			jQuery('.filter-size ul.checkbox-list li.active').each(function(){
  				size = size + jQuery(this).find('input').data('size') + '||';
  			})
  			size=size.substring(0,size.length -2);
  			if(size != ""){
  				size='('+size+')';
  				q+='&&'+size;
  			}
  			if ($('.sort-by').length > 0) {
  				$('.sort-by li').each(function(){
  					if($(this).hasClass('active')){
  						if ($(this).find('span').data('value') == 'manual') {
  							sortBy = '';
  						} else {
  							sortBy = '&sortby=' + $(this).find('span').data('filter');
  						}
  					}
  				});
  				sortByPicked = sortBy;
  			}
  			str_url += encodeURIComponent(q) + ")";
  			str = str_url;

  			jQuery.ajax({ // lấy tổng số trang của kết quả filter
  				url: "/search?q="+str_url+"&view=pagesize" + sortByPicked,	
  				async: false,
  				success:function(data){
          console.log("/search?q="+str_url+"&view=pagesize" + sortByPicked);
  					data = JSON.parse(data);
  					total_page = parseInt(data.pages);
  					total_product = parseInt(data.products);
          	awe_lazyloadImage();
              favoriMin.Wishlist.wishlistProduct();
           
  							$('.add_to_cart').click(function(e){	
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
             $(document).ready(function () {
				var modal = $('.quickview-product');
				var btn = $('.quick-view');
				var span = $('.quickview-close');

				btn.click(function () {
					modal.show();
				});

				span.click(function () {
					modal.hide();
				});

				$(window).on('click', function (e) {
					if ($(e.target).is('.modal')) {
						modal.hide();
					}
				});
			});
            
if ($(window).width() > 991) {
	$(document).ready(function(){
		tippy('[content]', {		
			// change these to your liking
			arrow: true,
			placement: 'right', // top, right, bottom, left
			delay: 5, //ms
			distance: 15, //px or string
			maxWidth: 300, //px or string

			// leave these as they are
			followCursor: true,
			allowHTML: true,
			theme: 'custom',
			ignoreAttributes: true,
			hideOnClick: true,
			content(reference) {
				const title = reference.getAttribute('content');
				reference.removeAttribute('content');
				return title;
			},
		});
	});
}

  				}
  			})
     
  			if(cur_page <= total_page){

  				jQuery.ajax({
  					url : "/search?q="+str_url+"&view=filter"+sortBy,
  					success: function(data){
  						setTimeout(function(){ 
  							$(".product-noloop").remove();
  							$(".listProduct-filter").html('');	
  							$(".listProduct-filter").html(data);	
  							$('.title-count b').html(total_product);
              callbackFitler();
  							if(productReviewsApp &&  productReviewsProloop){ ProductReviews.init(); }
  							if (promotionApp) {
    if (promotionApp_name == 'app_combo') {
        if (typeof comboApp !== 'undefined' && typeof comboApp.showGiftLabel === 'function') {
            comboApp.showGiftLabel();				
        }
    } else {
        if (typeof buyXgetY !== 'undefined' && typeof buyXgetY.showGiftLabel === 'function') {
            buyXgetY.showGiftLabel();	
        }
    }
  }
  							awe_lazyloadImage();
              favoriMin.Wishlist.wishlistProduct();
               
  							$('.add_to_cart').click(function(e){	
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
                 $(document).ready(function () {
				var modal = $('.quickview-product');
				var btn = $('.quick-view');
				var span = $('.quickview-close');

				btn.click(function () {
					modal.show();
				});

				span.click(function () {
					modal.hide();
				});

				$(window).on('click', function (e) {
					if ($(e.target).is('.modal')) {
						modal.hide();
					}
				});
			});
  						
if ($(window).width() > 991) {
	$(document).ready(function(){
		tippy('[content]', {		
			// change these to your liking
			arrow: true,
			placement: 'right', // top, right, bottom, left
			delay: 5, //ms
			distance: 15, //px or string
			maxWidth: 300, //px or string

			// leave these as they are
			followCursor: true,
			allowHTML: true,
			theme: 'custom',
			ignoreAttributes: true,
			hideOnClick: true,
			content(reference) {
				const title = reference.getAttribute('content');
				reference.removeAttribute('content');
				return title;
			},
		});
	});
}

  							if(total_page > 1){
  								$('.wraplist-collection .collection-loadmore').addClass('loadmore-filter').show();
  								$('.wraplist-collection .collection-loadmore a').attr('data-page',cur_page+1);
  							}
  							else{
  								$('.wraplist-collection .listProduct-filter').siblings(':not(h3)').hide();
  							}	
  						},300);
  					}
  				});
  			} else {
  				jQuery(".listProduct-filter").html('');	
  				jQuery(".listProduct-filter").append('<div class="col-md-12 product-noloop"><div class="collection-alert-no"><p>Không tìm thấy kết quả. Vui lòng thử lại!</p></div></div>');
  				jQuery('.wraplist-collection .collection-loadmore').hide();
  				jQuery(".title-count b").html("0");
  			}
  			
  		
  		}
  		var LoadOrigin = function(){
  			var view = "?view=data", pageView = '?view=pagesize';			
  			cur_page = 1;	
  			var collectionHd = "/collections/cham-soc-toc-da-dau";				
  			var urlQuery = collectionHd+view;

  			var pathName = window.location.pathname;
  			if(pathName.indexOf('vendors') > -1 || pathName.indexOf('types') > -1){
  				collectionHd = pathName + '?q='+paramUrl.q;
  				urlQuery = pathName + '?q='+paramUrl.q+view.replace('?','&');
  			}

  			if ($('.sort-by').length > 0) {
  				$('.sort-by li').each(function(){
  					if($(this).hasClass('active')){
  						if ($(this).find('span').data('value') == 'manual') {
  							sortBy = '';
  						} else {
  							sortBy = '&sort_by=' + $(this).find('span').data('value');
  						}
  					}
  				});
  				sortByPicked = sortBy;
  			}

  			$.ajax({
  				url: collectionHd + (collectionHd.indexOf('?') > -1?pageView.replace('?','&'):pageView),	
  				type: 'GET',
  				async: false,
  				success:function(data){					
  					data = JSON.parse(data);
  					total_page = parseInt(data.pages);
  					total_product = parseInt(data.products);
          callbackFitler();
          awe_lazyloadImage();
              favoriMin.Wishlist.wishlistProduct();

  							$('.add_to_cart').click(function(e){	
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
             $(document).ready(function () {
				var modal = $('.quickview-product');
				var btn = $('.quick-view');
				var span = $('.quickview-close');

				btn.click(function () {
					modal.show();
				});

				span.click(function () {
					modal.hide();
				});

				$(window).on('click', function (e) {
					if ($(e.target).is('.modal')) {
						modal.hide();
					}
				});
			});
            
if ($(window).width() > 991) {
	$(document).ready(function(){
		tippy('[content]', {		
			// change these to your liking
			arrow: true,
			placement: 'right', // top, right, bottom, left
			delay: 5, //ms
			distance: 15, //px or string
			maxWidth: 300, //px or string

			// leave these as they are
			followCursor: true,
			allowHTML: true,
			theme: 'custom',
			ignoreAttributes: true,
			hideOnClick: true,
			content(reference) {
				const title = reference.getAttribute('content');
				reference.removeAttribute('content');
				return title;
			},
		});
	});
}

  				}
  			});

  			$.ajax({
  				url: urlQuery+'&page='+cur_page+sortByPicked,
  				type: 'GET',
  				async: false,
  				success:function(data){
        
  					$('.wraplist-collection .listProduct-filter').html('');
  					if(cur_page >= total_page && total_page > 1){ 
  						$('.wraplist-collection .listProduct-filter').siblings(':not(h3)').hide();
  					}
  					else{
  						setTimeout(function(){ 
  							$('.wraplist-collection .listProduct-filter').append(data).addClass('loaded');
  							$('.title-count b').html(total_product);
  							$('.collection-loadmore .btn-loadmore').attr('data-page',cur_page+1);
  							$('.collection-loadmore').find('.btn-loadmore').removeClass('btn-loading')
  							$('.collection-loadmore').show();
                callbackFitler();
  							if(productReviewsApp &&  productReviewsProloop){ ProductReviews.init(); }
  							if (promotionApp) {
    if (promotionApp_name == 'app_combo') {
        if (typeof comboApp !== 'undefined' && typeof comboApp.showGiftLabel === 'function') {
            comboApp.showGiftLabel();				
        }
    } else {
        if (typeof buyXgetY !== 'undefined' && typeof buyXgetY.showGiftLabel === 'function') {
            buyXgetY.showGiftLabel();	
        }
    }
  }
  					 awe_lazyloadImage();
              favoriMin.Wishlist.wishlistProduct();
               
  							$('.add_to_cart').click(function(e){	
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
                 $(document).ready(function () {
				var modal = $('.quickview-product');
				var btn = $('.quick-view');
				var span = $('.quickview-close');

				btn.click(function () {
					modal.show();
				});

				span.click(function () {
					modal.hide();
				});

				$(window).on('click', function (e) {
					if ($(e.target).is('.modal')) {
						modal.hide();
					}
				});
			});
  						
if ($(window).width() > 991) {
	$(document).ready(function(){
		tippy('[content]', {		
			// change these to your liking
			arrow: true,
			placement: 'right', // top, right, bottom, left
			delay: 5, //ms
			distance: 15, //px or string
			maxWidth: 300, //px or string

			// leave these as they are
			followCursor: true,
			allowHTML: true,
			theme: 'custom',
			ignoreAttributes: true,
			hideOnClick: true,
			content(reference) {
				const title = reference.getAttribute('content');
				reference.removeAttribute('content');
				return title;
			},
		});
	});
}

  						}, 400);
  					}
         
  				}
  			});

  		}
  		$(document).on("click","#collection-body .collection-loadmore .btn-loadmore:not(.btn-loading)", function(e){
  			e.preventDefault();
  			$(this).addClass('btn-loading');
  			var btn = $(this);
  			var view = "?view=data", pageView = '?view=pagesize';			
  			var link = parseInt($(this).attr("data-page"));		
  			var collectionHd = "/collections/cham-soc-toc-da-dau";				
  			var urlQuery = collectionHd+view;
  			var pathName = window.location.pathname;

  			if(pathName.indexOf('vendors') > -1 || pathName.indexOf('types') > -1){
  				collectionHd = pathName + '?q='+paramUrl.q;
  				urlQuery = pathName + '?q='+paramUrl.q+view.replace('?','&');
  			}

  			if ($('.sort-by').length > 0) {			
  				if($('.sort-by li.active').length > 0){	
  					if ($('.sort-by li.active').find('span').data('value') == 'manual') {
  						sortBy = '';
  					} 
  					else {
  						if((hasChangeSort) || $('.checkbox-list li.active').length > 0){
  							sortBy = '&sortby=' + $('.sort-by li.active').find('span').data('filter');
  						}
  						else{
  							sortBy = '&sort_by=' + $('.sort-by li.active').find('span').data('value');
  						}
  					}
  				}
  				else{
  					sortBy = '';				
  				}
  				sortByPicked = sortBy;
  			}
      
  			if((activeFilter && $('.checkbox-list li.active').length == 0 && hasChangeSort == false) || (!activeFilter && activeSort && hasChangeSort == false)){
  				$.ajax({
  					url: collectionHd + (collectionHd.indexOf('?') > -1?pageView.replace('?','&'):pageView),	
  					type: 'GET',
  					async: false,
  					success:function(data){		
            data = JSON.parse(data);
  						total_page = parseInt(data.pages);
            console.log()
            callbackFitler();
            awe_lazyloadImage();
              favoriMin.Wishlist.wishlistProduct();

  							$('.add_to_cart').click(function(e){	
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
               $(document).ready(function () {
				var modal = $('.quickview-product');
				var btn = $('.quick-view');
				var span = $('.quickview-close');

				btn.click(function () {
					modal.show();
				});

				span.click(function () {
					modal.hide();
				});

				$(window).on('click', function (e) {
					if ($(e.target).is('.modal')) {
						modal.hide();
					}
				});
			});
              
if ($(window).width() > 991) {
	$(document).ready(function(){
		tippy('[content]', {		
			// change these to your liking
			arrow: true,
			placement: 'right', // top, right, bottom, left
			delay: 5, //ms
			distance: 15, //px or string
			maxWidth: 300, //px or string

			// leave these as they are
			followCursor: true,
			allowHTML: true,
			theme: 'custom',
			ignoreAttributes: true,
			hideOnClick: true,
			content(reference) {
				const title = reference.getAttribute('content');
				reference.removeAttribute('content');
				return title;
			},
		});
	});
}

  					}
  				});		
  				$.ajax({
  					url: urlQuery+'&page='+link+sortByPicked,					
  					type: 'GET',
  					async: false,
  					success:function(data){
  						setTimeout(function(){ 
  							$('.wraplist-collection .listProduct-filter').append(data).addClass('loaded');
  							$('.collection-loadmore').find('.btn-loadmore').removeClass('btn-loading');
                if(productReviewsApp &&  productReviewsProloop){	ProductReviews.init();	}
              callbackFitler();
                if (promotionApp) {
    if (promotionApp_name == 'app_combo') {
        if (typeof comboApp !== 'undefined' && typeof comboApp.showGiftLabel === 'function') {
            comboApp.showGiftLabel();				
        }
    } else {
        if (typeof buyXgetY !== 'undefined' && typeof buyXgetY.showGiftLabel === 'function') {
            buyXgetY.showGiftLabel();	
        }
    }
  }
  							  awe_lazyloadImage();
              favoriMin.Wishlist.wishlistProduct();

  							$('.add_to_cart').click(function(e){	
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
                 $(document).ready(function () {
				var modal = $('.quickview-product');
				var btn = $('.quick-view');
				var span = $('.quickview-close');

				btn.click(function () {
					modal.show();
				});

				span.click(function () {
					modal.hide();
				});

				$(window).on('click', function (e) {
					if ($(e.target).is('.modal')) {
						modal.hide();
					}
				});
			});
                
if ($(window).width() > 991) {
	$(document).ready(function(){
		tippy('[content]', {		
			// change these to your liking
			arrow: true,
			placement: 'right', // top, right, bottom, left
			delay: 5, //ms
			distance: 15, //px or string
			maxWidth: 300, //px or string

			// leave these as they are
			followCursor: true,
			allowHTML: true,
			theme: 'custom',
			ignoreAttributes: true,
			hideOnClick: true,
			content(reference) {
				const title = reference.getAttribute('content');
				reference.removeAttribute('content');
				return title;
			},
		});
	});
}

  						
  							if(link == 1){
  								$('.wraplist-collection .listProduct-filter').html('');
  							}
             
  							if(link >= total_page){ 
  								$('.wraplist-collection .listProduct-filter').siblings(':not(h3)').hide();
  							}
  						}, 350);
  					}
  				});
  				$(this).attr('data-page',link+1);
      
  			}
  			else{
  				jQuery.ajax({
  					url : "/search?q="+str+"&view=filter"+sortByPicked+'&page='+link,
  					success: function(data){
  						jQuery(".product-noloop").remove();					
  						setTimeout(function(){ 
  							$('.wraplist-collection .listProduct-filter').append(data).addClass('loaded');
  							$('.collection-loadmore').find('.btn-loadmore').removeClass('btn-loading');
                if(productReviewsApp &&  productReviewsProloop){	ProductReviews.init();	}
               if (promotionApp) {
    if (promotionApp_name == 'app_combo') {
        if (typeof comboApp !== 'undefined' && typeof comboApp.showGiftLabel === 'function') {
            comboApp.showGiftLabel();				
        }
    } else {
        if (typeof buyXgetY !== 'undefined' && typeof buyXgetY.showGiftLabel === 'function') {
            buyXgetY.showGiftLabel();	
        }
    }
  }
  							if(link >= total_page && total_page > 1){
  								$('.wraplist-collection .listProduct-filter').siblings(':not(h3)').hide();
  							}
  							else{
  								btn.attr('data-page',link+1);
  							}
  						}, 350);
  					}
  				});
  			}
  		});
  		$(document).on('click', '.heading-box .title-filter', function(e){
  			e.preventDefault();
  			$(".layered_filter_parent").append('<div class="overlays-rgba"></div>'); 
  			$('.collection-filter').find('.layered_filter_parent').fadeIn(100);	
  			$('.collection-filter').find('.layered_filter_parent').addClass('show-filter');	
  		});	
  		$(document).on('click', '.layered_filter_parent .close_filter,.layered_filter_parent .overlays-rgba', function(e){
  			e.preventDefault();
  			if($('.checkbox-list li.active').length == 0){
  				var originSort = $('.sort-by li.active').find('span').data('value');
  				$('.checkbox-sortby li').removeClass('active');
  				$('.checkbox-sortby li span[data-value="'+ originSort +'"]').parent().addClass('active');
       
  			}
  			closeFilterMobile();
  		});	
  	});
  function callbackFitler() {
    

    MrWeb.getCart(function(cart) {
        cart.items.map(function(item) {
            $('[data-handle="' + item.handle + '"]').addClass('action-count');
            $('[data-handle="' + item.handle + '"] input').val(item.quantity);
        });
    });
  }
