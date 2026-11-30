
if ((typeof MrWeb) === 'undefined') {
  MrWeb = {};
}

MrWeb.cultures = [
    {
        code: 'vi-VN',
        thousands: ',',
        decimal: '.',
        numberdecimal: 0,
        money_format: '{{amount}}'
    },
    {
        code: 'en-US',
        thousands: ',',
        decimal: '.',
        numberdecimal: 2,
        money_format: '{{amount}}'
    }
]

MrWeb.getCulture = function (code) {
    var culture;
    for (n = 0; n < MrWeb.cultures.length; n++) {
        if (MrWeb.cultures[n].code == code) {
            culture = MrWeb.cultures[n];
            break;
        }
    }
    if (!culture) {
        culture = MrWeb.cultures[0];
    }
    return culture;
}

MrWeb.format = MrWeb.getCulture(MrWeb.culture)
MrWeb.money_format = "{{amount}}";
/* 

Events (override!)

Example override:
  ... add to your theme.liquid's script tag....

  MrWeb.onItemAdded = function(line_item) {
    $('message').update('Added '+line_item.title + '...');
  }
  
*/

MrWeb.onError = function(XMLHttpRequest, textStatus) {
  // MrWeb returns a description of the error in XMLHttpRequest.responseText.
  // It is JSON.
  // Example: {"description":"The product 'Amelia - Small' is already sold out.","status":500,"message":"Cart Error"}
  var data = eval('(' + XMLHttpRequest.responseText + ')');
  if (!!data.message) {
    alert(data.message + '(' + data.status  + '): ' + data.description);
  } else {
    alert('Error : ' + MrWeb.fullMessagesFromErrors(data).join('; ') + '.');
  }
};

MrWeb.fullMessagesFromErrors = function(errors) {
  var fullMessages = [];
  jQuery.each(errors, function(attribute, messages) {
    jQuery.each(messages, function(index, message) {
      fullMessages.push(attribute + ' ' + message);
    });
  });
  return fullMessages
}

MrWeb.onCartUpdate = function(cart) {
  alert('There are now ' + cart.item_count + ' items in the cart.');
};  

MrWeb.onCartShippingRatesUpdate = function(rates, shipping_address) {
  var readable_address = '';
  if (shipping_address.zip) readable_address += shipping_address.zip + ', ';
  if (shipping_address.province) readable_address += shipping_address.province + ', ';
  readable_address += shipping_address.country
  alert('There are ' + rates.length + ' shipping rates available for ' + readable_address +', starting at '+ MrWeb.formatMoney(rates[0].price) +'.');
};  

MrWeb.onItemAdded = function(line_item) {
  alert(line_item.title + ' was added to your shopping cart.');
};

MrWeb.onProduct = function(product) {
  alert('Received everything we ever wanted to know about ' + product.title);
};


MrWeb.formatMoney = function (cents, format) {
  cents = cents / 100;
  if (typeof cents == 'string') cents = cents.replace(MrWeb.format.thousands, '');
  var value = '';
  var patt = /\{\{\s*(\w+)\s*\}\}/;
  var formatString = (format || this.money_format);

  function addCommas(moneyString) {
      return moneyString.replace(/(\d)(?=(\d\d\d)+(?!\d))/g, '$1' + MrWeb.format.thousands);
  }
  switch(formatString.match(patt)[1]) {
  case 'amount':
      value = addCommas(floatToString(cents, MrWeb.format.numberdecimal));
    break;
  case 'amount_no_decimals':
    value = addCommas(floatToString(cents, 0));
    break;
  case 'amount_with_comma_separator':
      value = floatToString(cents, MrWeb.format.numberdecimal).replace(/\./, ',');
    break;
  case 'amount_no_decimals_with_comma_separator':
    value = addCommas(floatToString(cents, 0)).replace(/\./, ',');
    break;
  }
  return formatString.replace(patt, value);
};

MrWeb.resizeImage = function(image, size) {
     try {
        if (size == 'original') {
            return image;
        } else {
            var matches = image.match(/(.*\/[\w\-\_\.]+)\.(\w{2,4})/);
            return matches[1].replace(/http:/g, '').replace(/https:/g, '') + '_' + size + '.' + matches[2];
        }
    } catch (e) {
        return image.replace(/http:/g, '').replace(/https:/g, '');
    }
};

MrWeb.addItem = function(variant_id, quantity, callback) {
  var quantity = quantity || 1;
  var params = {
    type: 'POST',
    url: '/cart/add.js',
    data: 'quantity=' + quantity + '&id=' + variant_id,
    dataType: 'json',
    success: function(line_item) { 
      if ((typeof callback) === 'function') {
        callback(line_item);
      }
      else {
        MrWeb.onItemAdded(line_item);
      }
    },
    error: function(XMLHttpRequest, textStatus) {
      MrWeb.onError(XMLHttpRequest, textStatus);
    }
  };
  jQuery.ajax(params);
};

MrWeb.addItemFromForm = function(form_id, callback) {
    var params = {
      type: 'POST',
      url: '/cart/add.js',
      data: jQuery('#' + form_id).serialize(),
      dataType: 'json',
      success: function(line_item) { 
        if ((typeof callback) === 'function') {
          callback(line_item);
        }
        else {
          MrWeb.onItemAdded(line_item);
        }
      },
      error: function(XMLHttpRequest, textStatus) {
        MrWeb.onError(XMLHttpRequest, textStatus);
      }
    };
    jQuery.ajax(params);
};

MrWeb.getCart = function(callback) {
  jQuery.getJSON('/cart.js', function (cart, textStatus) {
    if ((typeof callback) === 'function') {
      callback(cart);
    }
    else {
      MrWeb.onCartUpdate(cart);
    }
  });
};

MrWeb.getCartShippingRatesForDestination = function(shipping_address, callback) {
  var params = {
    type: 'GET',
    url: '/cart/shipping_rates.json',
    data: MrWeb.param({'shipping_address': shipping_address}),
    dataType: 'json',
    success: function(response) { 
      rates = response.shipping_rates
      if ((typeof callback) === 'function') {
        callback(rates, shipping_address);
      }
      else {
        MrWeb.onCartShippingRatesUpdate(rates, shipping_address);
      }
    },
    error: function(XMLHttpRequest, textStatus) {
      MrWeb.onError(XMLHttpRequest, textStatus);
    }
  }
  jQuery.ajax(params);
};

MrWeb.getProduct = function(handle, callback) {
  jQuery.getJSON('/products/' + handle + '.js', function (product, textStatus) {
    if ((typeof callback) === 'function') {
      callback(product);
    }
    else {
      MrWeb.onProduct(product);
    }
  });
};

MrWeb.changeItem = function(variant_id, quantity, callback) {
  var params = {
    type: 'POST',
    url: '/cart/change.js',
    data:  'quantity='+quantity+'&id='+variant_id,
    dataType: 'json',
    success: function(cart) { 
      if ((typeof callback) === 'function') {
        callback(cart);
      }
      else {
        MrWeb.onCartUpdate(cart);
      }
    },
    error: function(XMLHttpRequest, textStatus) {
      MrWeb.onError(XMLHttpRequest, textStatus);
    }
  };
  jQuery.ajax(params);
};

MrWeb.removeItem = function(variant_id, callback) {
  var params = {
    type: 'POST',
    url: '/cart/change.js',
    data:  'quantity=0&id='+variant_id,
    dataType: 'json',
    success: function(cart) { 
      if ((typeof callback) === 'function') {
        callback(cart);
      }
      else {
        MrWeb.onCartUpdate(cart);
      }
    },
    error: function(XMLHttpRequest, textStatus) {
      MrWeb.onError(XMLHttpRequest, textStatus);
    }
  };
  jQuery.ajax(params);
};

MrWeb.clear = function(callback) {
  var params = {
    type: 'POST',
    url: '/cart/clear.js',
    data:  '',
    dataType: 'json',
    success: function(cart) { 
      if ((typeof callback) === 'function') {
        callback(cart);
      }
      else {
        MrWeb.onCartUpdate(cart);
      }
    },
    error: function(XMLHttpRequest, textStatus) {
      MrWeb.onError(XMLHttpRequest, textStatus);
    }
  };
  jQuery.ajax(params);
};

MrWeb.updateCartFromForm = function(form_id, callback) {
  var params = {
    type: 'POST',
    url: '/cart/update.js',
    data: jQuery('#' + form_id).serialize(),
    dataType: 'json',
    success: function(cart) {
      if ((typeof callback) === 'function') {
        callback(cart);
      }
      else {
        MrWeb.onCartUpdate(cart);
      }
    },
    error: function(XMLHttpRequest, textStatus) {
      MrWeb.onError(XMLHttpRequest, textStatus);
    }
  };
  jQuery.ajax(params);
};

MrWeb.updateCartAttributes = function(attributes, callback) {
  var data = '';
  // If attributes is an array of the form:
  // [ { key: 'my key', value: 'my value' }, ... ]
  if (jQuery.isArray(attributes)) {
    jQuery.each(attributes, function(indexInArray, valueOfElement) {
      var key = attributeToString(valueOfElement.key);
      if (key !== '') {
        data += 'attributes[' + key + ']=' + attributeToString(valueOfElement.value) + '&';
      }
    });
  }
  // If attributes is a hash of the form:
  // { 'my key' : 'my value', ... }
  else if ((typeof attributes === 'object') && attributes !== null) {
    jQuery.each(attributes, function(key, value) {
        data += 'attributes[' + attributeToString(key) + ']=' + attributeToString(value) + '&';
    });
  }
  var params = {
    type: 'POST',
    url: '/cart/update.js',
    data: data,
    dataType: 'json',
    success: function(cart) {
      if ((typeof callback) === 'function') {
        callback(cart);
      }
      else {
        MrWeb.onCartUpdate(cart);
      }
    },
    error: function(XMLHttpRequest, textStatus) {
      MrWeb.onError(XMLHttpRequest, textStatus);
    }
  };
  jQuery.ajax(params);
};

// ---------------------------------------------------------
// POST to cart/update.js returns the cart in JSON.
// ---------------------------------------------------------
MrWeb.updateCartNote = function(note, callback) {
  var params = {
    type: 'POST',
    url: '/cart/update.js',
    data: 'note=' + attributeToString(note),
    dataType: 'json',
    success: function(cart) {
      if ((typeof callback) === 'function') {
        callback(cart);
      }
      else {
        MrWeb.onCartUpdate(cart);
      }
    },
    error: function(XMLHttpRequest, textStatus) {
      MrWeb.onError(XMLHttpRequest, textStatus);
    }
  };
  jQuery.ajax(params);
};


if (jQuery.fn.jquery >= '1.4') {
  MrWeb.param = jQuery.param;
} else {
  MrWeb.param = function( a ) {
    var s = [],
      add = function( key, value ) {
        // If value is a function, invoke it and return its value
        value = jQuery.isFunction(value) ? value() : value;
        s[ s.length ] = encodeURIComponent(key) + "=" + encodeURIComponent(value);
      };
  
    // If an array was passed in, assume that it is an array of form elements.
    if ( jQuery.isArray(a) || a.jquery ) {
      // Serialize the form elements
      jQuery.each( a, function() {
        add( this.name, this.value );
      });
    
    } else {
      for ( var prefix in a ) {
        MrWeb.buildParams( prefix, a[prefix], add );
      }
    }

    // Return the resulting serialization
    return s.join("&").replace(/%20/g, "+");
  }

  MrWeb.buildParams = function( prefix, obj, add ) {
    if ( jQuery.isArray(obj) && obj.length ) {
      // Serialize array item.
      jQuery.each( obj, function( i, v ) {
        if ( rbracket.test( prefix ) ) {
          // Treat each array item as a scalar.
          add( prefix, v );

        } else {
          MrWeb.buildParams( prefix + "[" + ( typeof v === "object" || jQuery.isArray(v) ? i : "" ) + "]", v, add );
        }
      });
      
    } else if ( obj != null && typeof obj === "object" ) {
      if ( MrWeb.isEmptyObject( obj ) ) {
        add( prefix, "" );

      // Serialize object item.
      } else {
        jQuery.each( obj, function( k, v ) {
          MrWeb.buildParams( prefix + "[" + k + "]", v, add );
        });
      }
          
    } else {
      // Serialize scalar item.
      add( prefix, obj );
    }
  }
  
  MrWeb.isEmptyObject = function( obj ) {
    for ( var name in obj ) {
      return false;
    }
    return true;
  }
  
  MrWeb.ExpressionSpecialChars = [
      { key: '(', val: '%26' },
      { key: ')', val: '%27' },
      { key: '|', val: '%28' },
      { key: '-', val: '%29' },
      { key: '&', val: '%30' }
  ];

  MrWeb.encodeExpressionValue = function (val) {
      if((typeof val) !== 'string' || val == null || val == "")
          return val;

      val = val.replace('%', '%25');
      for (n = 0; n < MrWeb.ExpressionSpecialChars.length ; n++) {
          var char = MrWeb.ExpressionSpecialChars[n];
          val = val.replace(char.key, char.val);
      }

      return val;
  }
}


/* Used by Tools */

function floatToString(numeric, decimals) {
    var amount = numeric.toFixed(decimals).toString();
    amount.replace('.',MrWeb.decimal);
    if(amount.match('^[\.' + MrWeb.decimal +']\d+')) {return "0"+amount; }
  else { return amount; }
}

/* Used by API */

function attributeToString(attribute) {
  if ((typeof attribute) !== 'string') {
    // Converts to a string.
    attribute += '';
    if (attribute === 'undefined') {
      attribute = '';
    }
  }
  // Removing leading and trailing whitespace.
  return jQuery.trim(attribute);
}
