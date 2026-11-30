window.awe = window.awe || {};
awe.init = function () {
	awe.showPopup();
	awe.hidePopup();	
};

let isload = 0;
$(window).on('scroll  mousemove touchstart',function(){
	try{
		if(!isload){
			isload = 1
			
			var wDWs = $(window).width();



			
			$(document).ready(function(){
				$('.search-header input').focus(function(eventClick) {
					eventClick.stopPropagation();
					$('.search-suggest').addClass('open');
					var swipermart= new Swiper('.productmart-swiper', {
						slidesPerView: 3,
						loop: false,
						grabCursor: true,
						roundLengths: true,
						slideToClickedSlide: false,
						spaceBetween: 20,
						autoplay: false,
						navigation: {
							nextEl: '.productmart-swiper .swiper-button-next',
							prevEl: '.productmart-swiper .swiper-button-prev',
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
								slidesPerView: 3,
								spaceBetween: 15
							},
							767: {
								slidesPerView: 3,
								spaceBetween: 15
							},
							991: {
								slidesPerView: 3,
								spaceBetween: 15
							},
							1200: {
								slidesPerView: 4,
								spaceBetween: 20
							}
						}
					});
				});
				$(document).click( function(eventClick){
					if ( !$(eventClick.target).closest('.search-header, .search-suggest').length ) {
						$('.search-suggest').removeClass('open');
					}
				});

			});
		$(document).ready(function(){
				function getItemSearch(name, smartjson){
					return fetch(`https://${window.location.hostname}/search?type=product&q=${name}&view=${smartjson}`)
						.then(res => res.json())
						.catch(err => console.error(err))
				}
				function getItemSearch2(title, smartjsonarticle){
					return fetch(`https://${window.location.hostname}/search?q=${title}&view=${smartjsonarticle}&type=article`)
						.then(res => res.json())
						.catch(err => console.error(err))
				}
				$('.search-smart input[type="text"]').bind('keyup change', function(e){
					let term = $(this).val().trim();
					let data = '';
					var resultbox = '';
					if(term.length > 1) {

						async function goawaySearch() {

							data = await getItemSearch(term, 'smartjson');



							setTimeout(function(){
								var sizeData = Object.keys(data).length;

								var check1 = data.searchResultCount;
								if(sizeData > 1) {	
								

									Object.keys(data).forEach(function(key) {

										if (data[key].url == undefined){

										} else {
											if (data[key].compare_price != 0 ) {
												resultbox += `<div class="product-smart"><a class="image_thumb" href="${data[key].url}" title="${data[key].name}"><img width="370" height="480" class="lazyload loaded" src="${data[key].image}" data-src="${data[key].image}" alt="${data[key].name}" data-was-processed="true"></a><div class="product-info"><h3 class="product-name line-clamp line-clamp-1"><a href="${data[key].url}" title="${data[key].name}">${data[key].name}</a></h3><div class="price-box"><span class="price">${data[key].price}</span><span class="compare-price">${data[key].compare_price}</span></div></div></div>`
											} else {
												resultbox += `<div class="product-smart"><a class="image_thumb" href="${data[key].url}" title="${data[key].name}"><img width="370" height="480" class="lazyload loaded" src="${data[key].image}" data-src="${data[key].image}" alt="${data[key].name}" data-was-processed="true"></a><div class="product-info"><h3 class="product-name line-clamp line-clamp-1"><a href="${data[key].url}" title="${data[key].name}">${data[key].name}</a></h3><div class="price-box"><span class="price">${data[key].price}</span></div></div></div>`
											}
										}
									});
									resultbox +=`<div class="see-more"><a href="/search?q=name:(*${term}*)&type=product"  title="Xem tất cả">Xem tất cả <b>${check1}</b> sản phẩm</a></div>`

									$('.list-search').html(resultbox);
								} else {

									$('.list-search').html('<span></span>');
								}


								if(sizeData == 0 ){
									$('.list-search').html('<div class="not-pro">Không có thấy kết quả tìm kiếm</div>');
								}
							}, 200);
						}
						goawaySearch();
						$('.list-search2').removeClass('open');
					}else {

						$('.list-search').html('');
						$('.list-search2').addClass('open');
					}

				});



			});
		
			


			$('.btn-close').click(function() {
				$(this).parents('.dropdown').toggleClass('open');
			}); 
			$('.ul_collections li > svg').click(function(){
				$(this).parent().toggleClass('current');
				$(this).toggleClass('fa-angle-down fa-angle-right');
				$(this).next('ul').slideToggle("fast");
				$(this).next('div').slideToggle("fast");
			});
			awe_backtotop();

			$('.menu-bar').on('click', function(){
					$('.opacity_menu').toggleClass('current');
					$('.header-nav').toggleClass('current');
        $(this).toggleClass('current');
        if(wDWs > 991){
      $('.header-menu-ver').toggleClass('current');
        }
      })
      $('.header-icon-menu').on('click', function(){
        $('.opacity_menu').toggleClass('current');
          $('.header').toggleClass('current');
        
      $(this).toggleClass('current');
      })
      $('.header-menu-ver .item_big li span').click(function(e){
				$(this).closest('ul').find('li').removeClass('current');
				$(this).closest('li').addClass('current');
				$(this).addClass('current');
			});

				$('.item_big li .fa').click(function(e){
					if($(this).hasClass('current')) {
						$(this).closest('ul').find('li, .fa').removeClass('current');
					} else {
						$(this).closest('ul').find('li, .fa').removeClass('current');
						$(this).closest('li').addClass('current');
						$(this).addClass('current');
					}
				});
			
				$('.opacity_menu, .title-mobile, .header-icon-menu.current').on('click', function(){
					$('.header-nav').removeClass('current');
          $('.header').removeClass('current');
          	$('.header-menu-ver').removeClass('current');
					$('.opacity_menu').removeClass('current');
          	$('.opacity_menu').removeClass('active');
$('.popup-coupon, .hethong-popup').removeClass('active');
             $('.thong-so-popup').removeClass('active');
				})
    $('.close-popup').on('click', function(){
				
					$('.opacity_menu').removeClass('current');
$('.popup-coupon').removeClass('active');
				})
			awe_category();


			$('.dropdown-toggle').click(function() {
				$(this).parent().toggleClass('open'); 	
			}); 



			function awe_convertVietnamese(str) { 
				str= str.toLowerCase();
				str= str.replace(/Ă |Ă¡|áº¡|áº£|Ă£|Ă¢|áº§|áº¥|áº­|áº©|áº«|Äƒ|áº±|áº¯|áº·|áº³|áºµ/g,"a"); 
				str= str.replace(/Ă¨|Ă©|áº¹|áº»|áº½|Ăª|á»|áº¿|á»‡|á»ƒ|á»…/g,"e"); 
				str= str.replace(/Ă¬|Ă­|á»‹|á»‰|Ä©/g,"i"); 
				str= str.replace(/Ă²|Ă³|á»|á»|Ăµ|Ă´|á»“|á»‘|á»™|á»•|á»—|Æ¡|á»|á»›|á»£|á»Ÿ|á»¡/g,"o"); 
				str= str.replace(/Ă¹|Ăº|á»¥|á»§|Å©|Æ°|á»«|á»©|á»±|á»­|á»¯/g,"u"); 
				str= str.replace(/á»³|Ă½|á»µ|á»·|á»¹/g,"y"); 
				str= str.replace(/Ä‘/g,"d"); 
				str= str.replace(/!|@|%|\^|\*|\(|\)|\+|\=|\<|\>|\?|\/|,|\.|\:|\;|\'| |\"|\&|\#|\[|\]|~|$|_/g,"-");
				str= str.replace(/-+-/g,"-");
				str= str.replace(/^\-+|\-+$/g,""); 
				return str; 
			} window.awe_convertVietnamese=awe_convertVietnamese;
			var wDWs = $(window).width();


			function awe_category(){
				$('.nav-category .fa-angle-right').click(function(e){
					$(this).toggleClass('fa-angle-down fa-angle-right');
					$(this).parent().toggleClass('active');
				});
				$('.nav-category .fa-angle-down').click(function(e){
					$(this).toggleClass('fa-angle-right');
					$(this).parent().toggleClass('active');
				});
			} window.awe_category=awe_category;


			function awe_backtotop() { 
				$(window).scroll(function() {
					$(this).scrollTop() > 200 ? $('.backtop').addClass('show') : $('.backtop').removeClass('show')
				});
				$('.backtop').click(function() {
					return $("body,html").animate({
						scrollTop: 0
					}, 800), !1
				});
			} window.awe_backtotop=awe_backtotop;

			if (wDWs > 992) {
				function horizontalNav() {
					return {
						wrapper: $('.header-menu-des'),
						navigation: $('.header-menu-des .header-nav'),
						item: $('.header-menu-des .header-nav .nav-item'),
						totalStep: 0,
						onCalcNavOverView: function(){
							let itemHeight = this.item.eq(0).outerWidth(),
								lilength = this.item.length,
								total = 0;
							for (var i = 0; i < lilength; i++) {
								itemHeight = this.item.eq(i).outerWidth();
								total += itemHeight;
							}
							return Math.ceil(total)
						},
						onCalcTotal: function(){
							let  navHeight = this.navigation.width();
							return Math.ceil(navHeight)
						},
						init:function(){
							this.totalStep = this.onCalcNavOverView();
							this.totalTo = this.onCalcTotal();
							if(this.totalStep > this.totalTo){
								$('.control-menu').addClass("d-lg-block");

							} 
						}
					}	
				}

			}
			$(document).ready(function() {
				var margin_left = 0;
				$('#prev').on('click', function(e) {
					e.preventDefault();
					animateMargin( 190 );
				});
				$('#next').on('click', function(e) {
					e.preventDefault();
					animateMargin( -190 );
				});
				const animateMargin = ( amount ) => {
					margin_left = Math.min(0, Math.max( getMaxMargin(), margin_left + amount ));
					$('ul.item_big').animate({
						'margin-left': margin_left
					}, 300);
				};
				const getMaxMargin = () => 
				$('ul.item_big').parent().width() - $('ul.item_big')[0].scrollWidth;

				
				if(window.matchMedia('(min-width: 992px)').matches){
		horizontalNav().init()
	}

			})
		
				$(document).on('click', '.js-copy',function(e){
					e.preventDefault();
					var copyText = $(this).attr('data-copy');
					var copyTextarea = document.createElement("textarea");
					copyTextarea.textContent = copyText;
					copyTextarea.style.position = "fixed";
					document.body.appendChild(copyTextarea);
					copyTextarea.select();
					document.execCommand("copy"); 
					document.body.removeChild(copyTextarea);
					var cur_text = $(this).text();
					var $cur_btn = $(this);
					$(this).addClass("iscopied");
					$(this).text("Đã lưu");
					setTimeout(function(){
						$cur_btn.removeClass("iscopied");
						$cur_btn.text(cur_text);
					},1500)
				})
		}
	}catch(e){
		console.log(e);
	}
});







var SuccessNoti = function(SuccessText){
	$.notify({
		// options
		title: '<strong>Tuyệt vời</strong><br>',
		message: SuccessText,
		icon: 'glyphicon glyphicon-ok'
	},{
		// settings
		element: 'body',
		//position: null,
		type: "success",
		//allow_dismiss: true,
		//newest_on_top: false,
		showProgressbar: false,
		placement: {
			from: "top",
			align: "right"
		},
		offset: 20,
		spacing: 10,
		z_index: 1031,
		delay: 3300,
		timer:1000,
		url_target: '_blank',
		mouse_over: null,
		animate: {
			enter: 'animated fadeInDown',
			exit: 'animated fadeOutRight'
		},
		onShow: null,
		onShown: null,
		onClose: null,
		onClosed: null,
		icon_type: 'class',
	});
}
var ErrorNoti = function(ErrorText){
	$.notify({
		// options
		title: '<strong>Thông báo</strong><br>',
		message: ErrorText,
		icon: 'glyphicon glyphicon-info-sign',
	},{
		// settings
		element: 'body',
		position: null,
		type: "warning",
		allow_dismiss: true,
		newest_on_top: false,
		showProgressbar: false,
		placement: {
			from: "top",
			align: "right"
		},
		offset: 20,
		spacing: 10,
		z_index: 1031,
		delay: 3300,
		timer: 1000,
		url_target: '_blank',
		mouse_over: null,
		animate: {
			enter: 'animated bounceInDown',
			exit: 'animated bounceOutUp'
		},
		onShow: null,
		onShown: null,
		onClose: null,
		onClosed: null,
		icon_type: 'class',
	});
};
