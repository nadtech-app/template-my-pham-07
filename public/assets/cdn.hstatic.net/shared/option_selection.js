if ((typeof MrWeb) == 'undefined') {
    var MrWeb = {};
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

// ---------------------------------------------------------------------------
// MrWeb generic helper methods
// ---------------------------------------------------------------------------
MrWeb.each = function (ary, callback) {
    for (var i = 0; i < ary.length; i++) {
        callback(ary[i], i);
    }
};

MrWeb.map = function (ary, callback) {
    var result = [];
    for (var i = 0; i < ary.length; i++) {
        result.push(callback(ary[i], i));
    }
    return result;
};

MrWeb.arrayIncludes = function (ary, obj) {
    for (var i = 0; i < ary.length; i++) {
        if (ary[i] == obj) {
            return true;
        }
    }
    return false;
};

MrWeb.uniq = function (ary) {
    var result = [];
    for (var i = 0; i < ary.length; i++) {
        if (!MrWeb.arrayIncludes(result, ary[i])) { result.push(ary[i]); }
    }
    return result;
};

MrWeb.isDefined = function (obj) {
    return ((typeof obj == 'undefined') ? false : true);
};

MrWeb.getClass = function (obj) {
    return Object.prototype.toString.call(obj).slice(8, -1);
};

MrWeb.extend = function (subClass, baseClass) {
    function inheritance() { }
    inheritance.prototype = baseClass.prototype;

    subClass.prototype = new inheritance();
    subClass.prototype.constructor = subClass;
    subClass.baseConstructor = baseClass;
    subClass.superClass = baseClass.prototype;
};

MrWeb.urlParam = function (name) {
    var match = RegExp('[?&]' + name + '=([^&]*)').exec(window.location.search);
    return match && decodeURIComponent(match[1].replace(/\+/g, ' '));
}



// ---------------------------------------------------------------------------
// MrWeb Product object
// JS representation of Product
// ---------------------------------------------------------------------------
MrWeb.Product = function (json) {
    if (MrWeb.isDefined(json)) { this.update(json); }
};

MrWeb.Product.prototype.update = function (json) {
    for (property in json) {
        this[property] = json[property];
    }
};

// returns array of option names for product
MrWeb.Product.prototype.optionNames = function () {
    if (MrWeb.getClass(this.options) == 'Array') {
        return this.options;
    } else {
        return [];
    }
};

// returns array of all option values (in order) for a given option name index
MrWeb.Product.prototype.optionValues = function (index) {
    if (!MrWeb.isDefined(this.variants)) { return null; }
    var results = MrWeb.map(this.variants, function (e) {
        var option_col = "option" + (index + 1);
        return (e[option_col] == undefined) ? null : e[option_col];
    });
    return (results[0] == null ? null : MrWeb.uniq(results));
};

// return the variant object if exists with given values, otherwise return null
MrWeb.Product.prototype.getVariant = function (selectedValues) {
    var found = null;
    if (selectedValues.length != this.options.length) { return found; }

    MrWeb.each(this.variants, function (variant) {
        var satisfied = true;
        for (var j = 0; j < selectedValues.length; j++) {
            var option_col = "option" + (j + 1);
            if (variant[option_col] != selectedValues[j]) {
                satisfied = false;
            }
        }
        if (satisfied == true) {
            found = variant;
            return;
        }
    });
    return found;
};

MrWeb.Product.prototype.getVariantById = function (id) {
    for (var i = 0; i < this.variants.length; i++) {
        var variant = this.variants[i];

        if (id == variant.id) {
            return variant;
        }
    }

    return null;
}

// ---------------------------------------------------------------------------
// Money format handler
// ---------------------------------------------------------------------------

MrWeb.formatMoney = function (cents, format) {
    cents = cents / 100;
    if (typeof cents == 'string') cents = cents.replace(MrWeb.format.thousands, '');
    var value = '';
    var patt = /\{\{\s*(\w+)\s*\}\}/;
    var formatString = (format || this.money_format);

    function addCommas(moneyString) {
        return moneyString.replace(/(\d)(?=(\d\d\d)+(?!\d))/g, '$1' + MrWeb.format.thousands);
    }
    switch (formatString.match(patt)[1]) {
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

function floatToString(numeric, decimals) {
    var amount = numeric.toFixed(decimals).toString();
    amount.replace('.', MrWeb.decimal);
    if (amount.match('^[\.' + MrWeb.decimal + ']\d+')) { return "0" + amount; }
    else { return amount; }
}
// ---------------------------------------------------------------------------
// OptionSelectors(domid, options)
//
// ---------------------------------------------------------------------------
MrWeb.OptionSelectors = function (existingSelectorId, options) {
    this.selectorDivClass = 'selector-wrapper';
    this.selectorClass = 'single-option-selector';
    this.variantIdFieldIdSuffix = '-variant-id';

    this.variantIdField = null;
    this.historyState = null;
    this.selectors = [];
    this.domIdPrefix = existingSelectorId;
    this.product = new MrWeb.Product(options.product);
    this.onVariantSelected = MrWeb.isDefined(options.onVariantSelected) ? options.onVariantSelected : function () { };

    this.replaceSelector(existingSelectorId); // create the dropdowns
    this.initDropdown();

    if (options.enableHistoryState) {
        this.historyState = new MrWeb.OptionSelectors.HistoryState(this);
    }

    return true;
};

MrWeb.OptionSelectors.prototype.initDropdown = function () {
    var options = { initialLoad: true };
    var successDropdownSelection = this.selectVariantFromDropdown(options);

    if (!successDropdownSelection) {
        var self = this;
        setTimeout(function () {
            if (!self.selectVariantFromParams(options)) {
                self.fireOnChangeForFirstDropdown.call(self, options);
            }
        });
    }
};

MrWeb.OptionSelectors.prototype.fireOnChangeForFirstDropdown = function (options) {
    if (!this.selectors && !this.selectors.length && this.selectors.length > 0) {
        this.selectors[0].element.onchange(options);
    }
};

MrWeb.OptionSelectors.prototype.selectVariantFromParamsOrDropdown = function (options) {
    var success = this.selectVariantFromParams(options)

    if (!success) {
        this.selectVariantFromDropdown(options);
    }
};

// insert new multi-selectors and hide original selector
MrWeb.OptionSelectors.prototype.replaceSelector = function (domId) {
    var oldSelector = document.getElementById(domId);
    if (oldSelector != null) {
        var parent = oldSelector.parentNode;
        MrWeb.each(this.buildSelectors(), function (el) {
            parent.insertBefore(el, oldSelector);
        });
        oldSelector.style.display = 'none';
        this.variantIdField = oldSelector;
    }
};

MrWeb.OptionSelectors.prototype.selectVariantFromDropdown = function (options) {
    var option = document.getElementById(this.domIdPrefix);
    if (!option) {
        return false;
    }
    option = option.querySelector("[selected]");
    if (option != null) {
        var variantId = option.value;
        return this.selectVariant(variantId, options);
    }
    return false;
};

MrWeb.OptionSelectors.prototype.selectVariantFromParams = function (options) {
    var variantId = MrWeb.urlParam("variant");
    return this.selectVariant(variantId, options);
};

MrWeb.OptionSelectors.prototype.selectVariant = function (variantId, options) {
    var variant = this.product.getVariantById(variantId);

    if (variant == null) {
        return false;
    }

    for (var i = 0; i < this.selectors.length; i++) {
        var element = this.selectors[i].element;
        var optionName = element.getAttribute("data-option")
        var value = variant[optionName];
        if (value == null || !this.optionExistInSelect(element, value)) {
            continue;
        }

        element.value = value;
    }


    if (typeof jQuery !== 'undefined') {
        jQuery(this.selectors[0].element).trigger('change', options);
    } else {
        this.selectors[0].element.onchange(options);
    }
    return true;
};

MrWeb.OptionSelectors.prototype.optionExistInSelect = function (select, value) {
    for (var i = 0; i < select.options.length; i++) {
        if (select.options[i].value == value) {
            return true;
        }
    }
}

// insertSelectors(domId, msgDomId)
// create multi-selectors in the given domId, and use msgDomId to show messages
MrWeb.OptionSelectors.prototype.insertSelectors = function (domId, messageElementId) {
    if (MrWeb.isDefined(messageElementId)) { this.setMessageElement(messageElementId); }

    this.domIdPrefix = "product-" + this.product.id + "-variant-selector";

    var parent = document.getElementById(domId);
    if (!parent) { return false };
    MrWeb.each(this.buildSelectors(), function (el) {
        parent.appendChild(el);
    });
};

// buildSelectors(index)
// create and return new selector element for given option
MrWeb.OptionSelectors.prototype.buildSelectors = function () {
    // build selectors
    for (var i = 0; i < this.product.optionNames().length; i++) {
        var sel = new MrWeb.SingleOptionSelector(this, i, this.product.optionNames()[i], this.product.optionValues(i));
        sel.element.disabled = false;
        this.selectors.push(sel);
    }

    // replace existing selector with new selectors, new hidden input field, new hidden messageElement
    var divClass = this.selectorDivClass;
    var optionNames = this.product.optionNames();
    var elements = MrWeb.map(this.selectors, function (selector) {
        var div = document.createElement('div');
        div.setAttribute('class', divClass);
        // create label if more than 1 option (ie: more than one drop down)
        if (optionNames.length > 1) {
            // create and appened a label into div
            var label = document.createElement('label');
            label.htmlFor = selector.element.id;
            label.innerHTML = selector.name;
            div.appendChild(label);
        }
        div.appendChild(selector.element);
        return div;
    });

    return elements;
};

// returns array of currently selected values from all multiselectors
MrWeb.OptionSelectors.prototype.selectedValues = function () {
    var currValues = [];
    for (var i = 0; i < this.selectors.length; i++) {
        var thisValue = this.selectors[i].element.value;
        currValues.push(thisValue);
    }
    return currValues;
};

// callback when a selector is updated.
MrWeb.OptionSelectors.prototype.updateSelectors = function (index, options) {
    var currValues = this.selectedValues(); // get current values
    var variant = this.product.getVariant(currValues);
    if (variant) {
        this.variantIdField.disabled = false;
        this.variantIdField.value = variant.id; // update hidden selector with new variant id
    } else {
        this.variantIdField.disabled = true;
    }

    this.onVariantSelected(variant, this, options);  // callback

    if (this.historyState != null) {
        this.historyState.onVariantChange(variant, this, options);
    }
};
// ---------------------------------------------------------------------------
// OptionSelectorsFromDOM(domid, options)
//
// ---------------------------------------------------------------------------

MrWeb.OptionSelectorsFromDOM = function (existingSelectorId, options) {
    // build product json from selectors
    // create new options hash
    var optionNames = options.optionNames || [];
    var priceFieldExists = options.priceFieldExists || true;
    var delimiter = options.delimiter || '/';
    var productObj = this.createProductFromSelector(existingSelectorId, optionNames, priceFieldExists, delimiter);
    options.product = productObj;
    MrWeb.OptionSelectorsFromDOM.baseConstructor.call(this, existingSelectorId, options);
};

MrWeb.extend(MrWeb.OptionSelectorsFromDOM, MrWeb.OptionSelectors);

// updates the product_json from existing select element
MrWeb.OptionSelectorsFromDOM.prototype.createProductFromSelector = function (domId, optionNames, priceFieldExists, delimiter) {
    if (!MrWeb.isDefined(priceFieldExists)) { var priceFieldExists = true; }
    if (!MrWeb.isDefined(delimiter)) { var delimiter = '/'; }

    var oldSelector = document.getElementById(domId);
    if (!oldSelector) { return false };
    var options = oldSelector.childNodes;
    var parent = oldSelector.parentNode;

    var optionCount = optionNames.length;

    // build product json + messages array
    var variants = [];
    var self = this;
    MrWeb.each(options, function (option, variantIndex) {
        if (option.nodeType == 1 && option.tagName.toLowerCase() == 'option') {
            var chunks = option.innerHTML.split(new RegExp('\\s*\\' + delimiter + '\\s*'));

            if (optionNames.length == 0) {
                optionCount = chunks.length - (priceFieldExists ? 1 : 0);
            }

            var optionOptionValues = chunks.slice(0, optionCount);
            var message = (priceFieldExists ? chunks[optionCount] : '');
            var variantId = option.getAttribute('value');

            var attributes = {
                available: (option.disabled ? false : true),
                id: parseFloat(option.value),
                price: message,
                option1: optionOptionValues[0],
                option2: optionOptionValues[1],
                option3: optionOptionValues[2]
            };
            variants.push(attributes);
        }
    });
    var updateObj = { variants: variants };
    if (optionNames.length == 0) {
        updateObj.options = [];
        for (var i = 0; i < optionCount; i++) { updateObj.options[i] = ('option ' + (i + 1)) }
    } else {
        updateObj.options = optionNames;
    }
    return updateObj;
};


// ---------------------------------------------------------------------------
// SingleOptionSelector
// takes option name and values and creates a option selector from them
// ---------------------------------------------------------------------------
MrWeb.SingleOptionSelector = function (multiSelector, index, name, values) {
    this.multiSelector = multiSelector;
    this.values = values;
    this.index = index;
    this.name = name;
    this.element = document.createElement('select');
    if (this.values != undefined) {
        for (var i = 0; i < this.values.length; i++) {
            var opt = document.createElement('option');
            opt.value = values[i];
            opt.innerHTML = values[i];
            this.element.appendChild(opt);
        }
    }
    this.element.setAttribute('class', this.multiSelector.selectorClass);
    this.element.setAttribute('data-option', 'option' + (index + 1));
    this.element.id = multiSelector.domIdPrefix + '-option-' + index;
    this.element.onchange = function (event, options) {
        options = options || {};

        multiSelector.updateSelectors(index, options);
    };

    return true;
};

// ---------------------------------------------------------------------------
// Image.switchImage
// helps to switch variant images on variant selection
// ---------------------------------------------------------------------------
MrWeb.Image = {

    preload: function (images, size) {
        for (var i = 0; i < images.length; i++) {
            var image = images[i];

            this.loadImage(this.getSizedImageUrl(image, size));
        }
    },

    loadImage: function (path) {
        new Image().src = path;
    },

    switchImage: function (image, element, callback) {
        if (!image) {
            return;
        }

        var size = this.imageSize(element.src)
        var imageUrl = this.getSizedImageUrl(image.src, size);

        if (callback) {
            callback(imageUrl, image, element);
        } else {
            element.src = imageUrl;
        }
    },

    imageSize: function (src) {
        var match = src.match(/(1024x1024|2048x2048|pico|icon|thumb|small|compact|medium|large|grande)\./);

        if (match != null) {
            return match[1];
        } else {
            return null;
        }
    },

    getSizedImageUrl: function (src, size) {
        if (size == null) {
            return src;
        }

        if (size == 'master') {
            return this.removeProtocol(src);
        }

        var match = src.match(/\.(jpg|jpeg|gif|png|bmp|bitmap|tiff|tif)(\?v=\d+)?/);

        if (match != null) {
            var prefix = src.split(match[0]);
            var suffix = match[0];

            return this.removeProtocol(prefix[0] + "_" + size + suffix);
        } else {
            return null;
        }
    },

    removeProtocol: function (path) {
        return path.replace(/http(s)?:/, "");
    }
};


// ---------------------------------------------------------------------------
// MrWeb.HistoryState
// Gets events from Push State
// ---------------------------------------------------------------------------

MrWeb.OptionSelectors.HistoryState = function (optionSelector) {
    if (this.browserSupports()) {
        this.register(optionSelector);
    }
};

MrWeb.OptionSelectors.HistoryState.prototype.register = function (optionSelector) {
    window.addEventListener("popstate", function (event) {
        optionSelector.selectVariantFromParamsOrDropdown({ popStateCall: true });
    });
};

MrWeb.OptionSelectors.HistoryState.prototype.onVariantChange = function (variant, selector, data) {
    if (this.browserSupports()) {
        if (variant && !data.initialLoad && !data.popStateCall) {
            window.history.pushState({}, document.title, "?variant=" + variant.id);
        }
    }
};

MrWeb.OptionSelectors.HistoryState.prototype.browserSupports = function () {
    return window.history && window.history.pushState;
};