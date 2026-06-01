// Copyright (c) 2015, Frappe Technologies Pvt. Ltd. and Contributors
// MIT License. See license.txt

// for translation
frappe._ = function (txt, replace, context = null) {
	if (!txt) return txt;
	if (typeof txt != "string") return txt;

	const custom_rebrands = {
		"ERPNext": "Astral ERP",
		"CRM": "Astral CRM",
		"POS": "Astral POS",
		"Point of Sale": "Astral POS"
	};
	if (custom_rebrands[txt]) {
		txt = custom_rebrands[txt];
	}

	let translated_text = "";

	let key = txt; // txt.replace(/\n/g, "");
	if (context) {
		translated_text = frappe._messages[`${key}:${context}`];
	}

	if (!translated_text) {
		translated_text = frappe._messages[key] || txt;
	}

	if (replace && typeof replace === "object") {
		translated_text = $.format(translated_text, replace);
	}

	// Dynamic branding replacement
	if (typeof translated_text === "string") {
		translated_text = translated_text
			.replace(/\bERPNext\b/g, "Astral ERP")
			.replace(/\bCRM\b/g, "Astral CRM")
			.replace(/\bPOS\b/g, "Astral POS")
			.replace(/\bPoint of Sale\b/g, "Astral POS")
			.replace(/\bpoint of sale\b/g, "astral pos");
	}

	return translated_text;
};

window.__ = frappe._;

frappe.get_languages = function () {
	if (!frappe.languages) {
		frappe.languages = [];
		$.each(frappe.boot.lang_dict, function (lang, value) {
			frappe.languages.push({ label: lang, value: value });
		});
		frappe.languages = frappe.languages.sort(function (a, b) {
			return a.value < b.value ? -1 : 1;
		});
	}
	return frappe.languages;
};
