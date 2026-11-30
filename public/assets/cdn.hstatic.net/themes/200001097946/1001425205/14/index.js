	$(".not-dqtab").each( function(e){
				var $this1 = $(this);
				var datasection = $this1.closest('.not-dqtab').attr('data-section');
				$this1.find('.tabs-title li:first-child').addClass('current');
				var view = $this1.closest('.not-dqtab').attr('data-view');
				$this1.find('.tab-content').first().addClass('current');
				var droptab = $(this).find('.tab-desktop');
				$this1.find('.tabs-title.ajax li').click(function(){
					var $this2 = $(this),
						tab_id = $this2.attr('data-tab'),
						url = $this2.attr('data-url');
					var etabs = $this2.closest('.e-tabs');
					etabs.find('.tab-viewall').attr('href',url);
					etabs.find('.tabs-title li').removeClass('current');
					etabs.find('.tab-content').removeClass('current');
					$this2.addClass('current');
					etabs.find("."+tab_id).addClass('current');
					if(!$this2.hasClass('has-content')){
						$this2.addClass('has-content');		
						getContentTab(url,"."+ datasection+" ."+tab_id,view);
					}
				});
			});
		function getContentTab(url,selector){

				url ="/collections/"+url+"?view=ajaxload4";

				var loading = '<div style="width: 100%; margin-top: 20px" class="text-center">Đang tải dữ liệu...</div>';
				var fill = $(selector);
				console.log(url)
				$.ajax({
					type: 'GET',
					url: url,
					beforeSend: function() {
						$(selector).html(loading);
					},
					success: function(data) {
						var content = $(data);
						setTimeout(function(){
							$(selector).html(content.html());
							awe_lazyloadImage();
              favoriMin.Wishlist.wishlistProduct();
							$(selector+' .add_to_cart').click(function(e){	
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

						},300);

					},
					error: function(err){
						$(selector).html('<div style="margin-top: 20px" class="alert alert-warning alert-warning2 alert-dismissible margin-top-15 section" role="alert">		Sản phẩm đang được cập nhật.	</div>');
					},
					dataType: "html"
				});
			};
