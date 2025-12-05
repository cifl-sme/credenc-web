"use strict";
//jQuery time
var current_fs, next_fs, previous_fs; //fieldsets
var left, opacity, scale; //fieldset properties which we will animate
var animating; //flag to prevent quick multi-click glitches

function preFillData(){
		var leadsId = localStorage.getItem("lead_id_crm");
		var urls = '/overviewdata/' + leadsId;
		console.log(urls)
		$.getJSON(urls,
			function(data){
				$.each(data, function(i,item){
					console.log(item)
					console.log(item.borrowerData.ugcollegeCity)
					console.log(item.parentData[0].parentOccupation)
					$('#your_board').select2().val(item.borrowerData.tenthschool).trigger("change");
					$('input:radio[name="cgpaGroup"]').filter('[value='+item.borrowerData.tenthmarks/10+']').attr('checked', true);
					$('#twelve_board').select2().val(item.borrowerData.twelthschool).trigger("change");
					$('input:radio[name="twelvepGroup"]').filter('[value='+item.borrowerData.twelthmarks+']').attr('checked', true);
					var option = new Option(item.borrowerData.collegeName, item.borrowerData.collegeName, true, true);
   					$('#college').append(option).trigger('change');
					$('#course').val(item.borrowerData.degree);
					$('#gyear').val(item.borrowerData.collegeyear);
					var option = new Option(item.borrowerData.ugcollegeCity, item.borrowerData.ugcollegeCity, true, true);
   					$('#city_study').append(option).trigger('change');
					//$('#city_study').select2().val(item.borrowerData.ugcollegeCity).trigger("change");
					$('input:radio[name="ugCgpaGroup"]').filter('[value='+item.borrowerData.collagemarks/10+']').attr('checked', true);
					$('#s_exam').val(item.testScoreData[0].testName);
					$('#e_score').val(item.testScoreData[0].testScore);		
					$('input:radio[name="yexpGroup"]').filter('[value='+item.borrowerData.year+']').attr('checked', true);			
					$('#f_name').val(item.parentData[0].parentName); 
					$('input:radio[name="occupationGroup"]').filter(`[value="`+item.parentData[0].parentOccupation+`"]`).attr('checked', true);	
					$('#m_name').val(item.parentData[1].parentName); 
					
					$('input:radio[name="moccupationGroup"]').filter('[value='+item.parentData[1].parentOccupation+']').attr('checked', true);	
					$('input:radio[name="mincomeGroup"]').filter('[value='+item.parentData[1].parentIncome+']').attr('checked', true);	
					
				});
			});
}
$(document).ready(function (e) {

	if(lead_id_crm){
		localStorage.setItem("lead_id_crm", lead_id_crm.leadId);
		preFillData()
	}
	$(window).keydown(function (event) {
		if (event.keyCode == 13) {
			event.preventDefault();
			return false;
		}
	});



	$('input[name="cgpaGroup"]').change(function () {
		$(this).closest('div').find('.help-block').remove();
	});

	$('input[name="expGroup"]').change(
		function () {
			if ($(this).is(':checked') && $(this).val() == 'no') {
				$('.expYear').css({ "visibility": "hidden" })
			} else {
				$('.expYear').css({ "visibility": "visible" })
			}
		});

	$('input[name="marksGroup"]').change(
		function () {
			if ($(this).is(':checked') && $(this).val() == 'Percentage') {
				$('.cgpa').css({ "display": "none" })
				$('.tenPercentage').css({ "display": "block" })
			} else {
				$('.cgpa').css({ "display": "block" })
				$('.tenPercentage').css({ "display": "none" })
				//$("input[name=tenpGroup][value='25']").prop("checked",false);
				//$("input[name=cgpaGroup][value='2.5']").prop("checked",true);
			}
		});

	$('input[name="ugMarksGroup"]').change(
		function () {
			if ($(this).is(':checked') && $(this).val() == 'ugpercentage') {
				$('.ugcgpa').css({ "display": "none" })
				$('.ugPercentage').css({ "display": "block" })
				//$("input[name=ugPerGroup][value='25']").prop("checked",true);
				//$("input[name=ugCgpaGroup][value='2.5']").prop("checked",false);
			} else {
				$('.ugcgpa').css({ "display": "block" })
				$('.ugPercentage').css({ "display": "none" })
				//$("input[name=ugPerGroup][value='25']").prop("checked",false);
				//$("input[name=ugCgpaGroup][value='2.5']").prop("checked",true);
			}
		});


	// var userAgent = navigator.userAgent || navigator.vendor || window.opera;

	//   // Windows Phone must come first because its UA also contains "Android"
	// if (/windows phone/i.test(userAgent)) {
	//     return "Windows Phone";
	// }

	// if (/android/i.test(userAgent)) {
	//     $(".preform.modal .modal-dialog").css({"height": "100vh", "max-width": "100%", overflow:scroll});
	// }

	// // iOS detection from: http://stackoverflow.com/a/9039885/177710
	// if (/iPad|iPhone|iPod/.test(userAgent) && !window.MSStream) {
	//     // $(".preform.modal .modal-dialog").css({"height": "auto", "max-width": "100%"});
	// }	

	$('.modal-body').scrollbar();

	$('body').on('click', '.getStarted', function () {
		$('body').addClass('modal-open')
	});



	$('.preform, .form-data, .success').modal({
		backdrop: 'static',
		keyboard: true,
		show: false
	});

	$('.panel-title > a').click(function () {
		$(this).find('i').toggleClass('fa-plus fa-minus')
			.closest('panel').siblings('panel')
			.find('i')
			.removeClass('fa-minus').addClass('fa-plus');
	});
	$('.couterup').countTo();
	var counter = 0;
	setInterval(function () {
		var c = counter % $('.about li').length;
		$('.about li').removeClass('active');
		$('.about li').eq(c).addClass('active');
		$('.about img').removeClass('active');
		$('.about img').eq(c).addClass('active');
		++counter
	}, 2000);

	//find?q=mca
    $(".js-example-basic-multiple").select2({
        ajax: {
            url: '/appnew/form/cityList',
            dataType: 'json',
            delay: 50,
            data: function(params) {
				var query = {
					query: params.term,
				}
				console.log(query)
				if (query.query == undefined) {
					var query = {
						query: 'a',
					}
				}
                return query
            },
            processResults: function(data, params) {
				console.log(data)
				return {
					results: $.map(data, function (item) {
						return {
							id: item.text,
							text: item.text,
						}
					})
				};
            },
            cache: true
        },
        placeholder: 'Select city'
		}).on('select2:opening', function (e) {
			$(this).data('select2').$dropdown.find(':input.select2-search__field').attr('placeholder', 'Type your city')
		})

// college name

$("#college").select2({
	ajax: {
		url: '/find',
		dataType: 'json',
		delay: 0,
		data: function(params) {
			var q = {
				q: params.term,
			}
			console.log(q)
			if (q.q == undefined) {
				var q = {
					q: 'aba',
				}
			}
			return q
		},
		processResults: function(data, params) {
			params.page = params.page || 1;
			return {
				results: $.map(data, function (item) {
					return {
						id: item,
						text: item,
					}
				})
			};
		},
		cache: true
	},
	placeholder: 'Select your college'
	}).on('select2:opening', function (e) {
		$(this).data('select2').$dropdown.find(':input.select2-search__field').attr('placeholder', 'Select your college')
	})

/*	$('#college').select2({
		ajax: {
			url: '/find',
			dataType: 'json',
			delay: 250,
			data: function (params) {
				var q = {
					q: params.term,
				}
				console.log(q)
				if (q.q == undefined) {
					var q = {
						q: 'a',
					}
				}
				return q;
			},
			processResults: function (data) {
				return {
					results: $.map(data, function (item) {
						console.log(data)
						return {
							id: item,
							text: item,
						}
					})
				};
			},
			// error: function(response) { alert("error fetching data"); } ,
			transport: function () {
				return $.ajax().error(function () {
					alert("error fetching data");
				});
			}
		},
		placeholder: 'Select your college',
		// searchInputPlaceholder: 'Search college...'
	}).on('select2:opening', function (e) {
		$(this).data('select2').$dropdown.find(':input.select2-search__field').attr('placeholder', 'Type your college')
	})


	//$("#cityy").select2();
	$('.js-example-basic-multiple').select2({
		ajax: {
			url: '/appnew/form/cityList',
			dataType: 'json',
			delay: 250,
			data: function (params) {
				var query = {
					query: params.term,
				}
				if (query.query == undefined) {
					var query = {
						query: 'a',
					}
				}
				return query;
			},
			processResults: function (data) {
				//console.log(data)
				return {
					//results: data
					results: $.map(data, function (item) {
						console.log(item.text)
						return {
							id: item.text,
							text: item.text,
						}
					})
				};
			},
			// error: function(response) { alert("error fetching data"); } ,
			transport: function () {
				return $.ajax().error(function () {
					alert("error fetching data");
				});
			}
		},
		placeholder: 'Select city'
	}).on('select2:opening', function (e) {
		$(this).data('select2').$dropdown.find(':input.select2-search__field').attr('placeholder', 'Type your city')
	})
*/
// 12th board list 
	let twelveBoard = [...tenthBoard, ...extraBoard];

$("#twelve_board").select2({
	data: $.map(twelveBoard, function (json) {
		return {
			id: json.boardAbbreviation,
			text: json.boardAbbreviation
		}
	}),
	placeholder: 'Select your board',
	//searchInputPlaceholder: 'Search state...'
}).on('select2:opening', function (e) {
	$(this).data('select2').$dropdown.find(':input.select2-search__field').attr('placeholder', 'Type your board name')
})

// 10th board list

$("#your_board").select2({
	data: $.map(tenthBoard, function (json) {
		return {
			id: json.boardAbbreviation,
			text: json.boardAbbreviation
		}
	}),
	placeholder: 'Select your board',
	//searchInputPlaceholder: 'Search state...'
}).on('select2:opening', function (e) {
	$(this).data('select2').$dropdown.find(':input.select2-search__field').attr('placeholder', 'Type your board name')
})



$(".submits").click(function (e) {
	e.preventDefault();
	$.validator.addMethod(
		"regex",
		function (value, element, regexp) {
			var re = new RegExp(regexp);
			return re.test(value);
		},
	);

	if (!$('#preApp').valid()) {
		e.preventDefault()
	}
	if ($('#preApp').valid() === true) {
		e.preventDefault()
		sendOTP('preapprovalsignup');
		$('.form-data').modal('hide');
	}
	console.log('test');
});

});

// $(".submits").click(function(){
	var preForm = $("#preApp");
	preForm.validate({
		errorElement: 'span',
		errorClass: 'help-block',
		highlight: function (element, error, validClass) {
			$(element).closest('.form-group').addClass("has-error");
		},
		unhighlight: function (element, errorClass, validClass) {
			$(element).closest('.form-group').removeClass("has-error");
		},
		rules: {
			user_full_name: {
				maxlength: 40,
				regex: "[a-z]+"
			},
			user_email_id: {
				required: true,
				email: true
			},
			user_contact_no: {
				regex: "[0-9]+",
				maxlength: 10,
				minlength: 10,
			},
		},
		messages: {
			user_full_name: {
				regex: "Please enter a name ",
			},
			user_email_id: {
				required: "Please enter a valid email address",
			},
			user_contact_no: {
				regex: "Please enter a valid mobile number",
			},
		}
	});
	
	// })
	
	$(".next").click(function (e) {
		// $.validator.addMethod("usernameRegex", function(value, element) {
		//     return this.optional(element) || /^[a-zA-Z0-9]*$/i.test(value);
		// }, "Username must contain only letters, numbers");
	
		// if(!$('input[name="cgpaGroup"]:checked').length) {
		// 	$('input[name="cgpaGroup"]').closest('div').append($('<div class="help-block">Select your CGPA score</div>'));
		// 	event.preventDefault();
		// 	return false;
		// }
	
		$('.modal-body').scrollTop(0);

		$('.preform.modal #msform fieldset').css({ "height": "auto" })
	
		$.validator.addMethod(
			"regex",
			function (value, element, regexp) {
				var re = new RegExp(regexp);
				return re.test(value);
			},
		);
	
		var form = $("#msform");
		form.validate({
			errorElement: 'span',
			errorClass: 'help-block',
			highlight: function (element, errorClass, validClass) {
				$(element).closest('.form-group').addClass("has-error");
			},
			unhighlight: function (element, errorClass, validClass) {
				$(element).closest('.form-group').removeClass("has-error");
			},
			// errorPlacement: function (error, element) {
			// 	if (element.attr("type") == "radio") {
			// 		error.insertAfter($(element).parents('div.checkRadioContainer'));
			// 	}
			// 	else if(element.hasClass('select2') && element.next('.select2-container').length) {
			// 		error.insertAfter(element.next('span.select2-container'));
			// 	} else {
			// 		error.insertAfter($(element));
			// 	}
			// },
	
			errorPlacement: function (error, element) {
			if(element.hasClass('select2') && element.next('.select2-container').length) {
				error.insertAfter(element.next('.select2-container'));
			} else if (element.parent('.input-group').length) {
				error.insertAfter(element.parent());
			}
			else if (element.prop('type') === 'radio' && element.parent('.radio-inline').length) {
				error.insertAfter(element.parent().parent());
			}
			else if (element.prop('type') === 'checkbox' || element.prop('type') === 'radio') {
				error.appendTo(element.parent().parent());
			}
			else {
				error.insertAfter(element);
			}
		},
			rules: {
				name: {
					//usernameRegex: true,
					// required: true,
					maxlength: 40,
					regex: "[a-zA-Z]+"
				},
				f_name: {
					required: true
				},
				m_name: {
					regex: "[a-zA-Z]+"
				},
				occupationGroup: {
					required: true
				},
				moccupationGroup: {
					required: true
				},
				mincomeGroup: {
					required: true
				},
				cgpaGroup: {
					required: function () {
						return $('#cgpa').is(':checked');
					}
				},
				twelvepGroup: {
					required: true,
				},
				tenpGroup: {
					required: true
				},
				ugCgpaGroup: {
					required: true
				},
				ugPerGroup: {
					required: true
				},
				yexpGroup:{
					required:function(){
						return $('#expGroupy').is(':checked'); 
					}
				},
				gyear: {
					maxlength: 4,
					regex: "[0-9]+"
				},
				city: {
					required: true,
				},
				your_board: {
					required: true,
				},
				twelve_board:{
					required:true,
				},
				city_study:{
					required:true,
				},
				school: {
					regex: "[a-zA-Z]+"
				},
				marks1: {
					regex: "[0-9]+"
				},
				marks2: {
					regex: "[0-9]+"
				},
				college: {
					required: true,
				},
				course: {
					regex: "[a-zA-Z]+"
				},
				cmarks: {
					regex: "[0-9]+"
				},
				city_job: {
					regex: "[a-zA-Z]+"
				},
				industry_choice: {
					required: true,
				},
	
			},
			messages: {
				name: {
					regex: "Name length must be string and between 4 and 20",
				},
				f_name: {
					regex: "Please enter your father's name",
				},
				occupationGroup: {
					required: "Select your father's occupation",
				},
				moccupationGroup: {
					required: "Select your mother's occupation",
				},
				yexpGroup:{
					required:"Select your work experience"
				},
				mincomeGroup: {
					required: "Select your overall family income",
				},
				m_name: {
					regex: "Enter your mother's name",
				},
				cgpaGroup: {
					required: "Select your 10th score",
				},
				twelvepGroup: {
					required: "Select your 12th score",
				},
				tenpGroup: {
					required: "Select your 10th score",
				},
				gyear: {
					regex: "Enter your passing year",
				},
				city: {
					required: "Please select the city",
				},
				your_board: {
					required: "Please select your 10th board",
				},
				twelve_board:{
					required:"Please select your 12th board"
				},
				city_study:{
					required:"Select your college city"
				},
				school: {
					regex: "Enter your school name",
				},
				college: {
					required: "Enter your college name",
				},
				course: {
					regex: "Enter your course name",
				},
				cmarks: {
					regex: "Enter your college score",
				},
				city_job: {
					required: "Select your job city",
				},
			}
		});
		if (form.valid() === true) {
			e.preventDefault()
			saveData();
			if (animating) return false;
			animating = true;
	
			current_fs = $(this).parent();
			next_fs = $(this).parent().next();
	
			//activate next step on progressbar using the index of next_fs
			$("#progressbar li").eq($("fieldset").index(next_fs)).addClass("active");
			//show the next fieldset
			next_fs.show();
			//hide the current fieldset with style
			current_fs.animate({ opacity: 0 }, {
				step: function (now, mx) {
					//as the opacity of current_fs reduces to 0 - stored in "now"
					//1. scale current_fs down to 80%
					scale = 1 - (1 - now) * 0.2;
					//2. bring next_fs from the right(50%)
					left = (now * 50) + "%";
					//3. increase opacity of next_fs to 1 as it moves in
					opacity = 1 - now;
					current_fs.css({
						'transform': 'scale(' + scale + ')',
						'position': 'absolute'
					});
					next_fs.css({ 'left': left, 'opacity': opacity });
				},
				duration: 800,
				complete: function () {
					current_fs.hide();
					animating = false;
				},
				//this comes from the custom easing plugin
				easing: 'easeInOutBack'
			});
		}
	});
	
	$(".previous").click(function () {
		$('.modal-body').scrollTop(0);
		$('.preform.modal #msform fieldset').css({ "position": "relative", "max-height": "100%" })
	
		if (animating) return false;
		animating = true;
	
		current_fs = $(this).parent();
		previous_fs = $(this).parent().prev();
	
		//de-activate current step on progressbar
		$("#progressbar li").eq($("fieldset").index(current_fs)).removeClass("active");
	
		//show the previous fieldset
		previous_fs.show();
		//hide the current fieldset with style
		current_fs.animate({ opacity: 0 }, {
			step: function (now, mx) {
				//as the opacity of current_fs reduces to 0 - stored in "now"
				//1. scale previous_fs from 80% to 100%
				scale = 0.8 + (1 - now) * 0.2;
				//2. take current_fs to the right(50%) - from 0%
				left = ((1 - now) * 50) + "%";
				//3. increase opacity of previous_fs to 1 as it moves in
				opacity = 1 - now;
				current_fs.css({ 'left': left });
				previous_fs.css({ 'transform': 'scale(' + scale + ')', 'opacity': opacity });
			},
			duration: 800,
			complete: function () {
				current_fs.hide();
				animating = false;
			},
			//this comes from the custom easing plugin
			easing: 'easeInOutBack'
		});
	});
	
	$(".submit").click(function (e) {
		//console.log('test')
		e.preventDefault()
	
		$.validator.addMethod(
			"regex",
			function (value, element, regexp) {
				var re = new RegExp(regexp);
				return re.test(value);
			}, 
		);
		var form = $("#msform");
		form.validate();
		if (form.valid() === true) {

		saveData()
		$('.preform').modal('hide');
		$('.success').modal('show');
		}
	})



	function saveData() {

			//e.preventDefault()
			// saveDetails()
			var leadId = localStorage.getItem("lead_id_crm");
			//var leadId = lead_id_crm.leadId;
			console.log(leadId)
			//Basic details
			var name = $('#name').val();
			//var age = $('#age').val();
			//var city = $('#cityy').val();
			var school = $('#school').val();
			//var marks1 = $('input[name="cgpaGroup"]:checked').val();
			//var marks2 = $('#marks2').val();
			var tenth_board = $('#your_board').val();
			var cgpa_group = $('input[name="cgpaGroup"]:checked').val();
			var tenp_group = $('input[name="tenpGroup"]:checked').val();

			var twelth_board = $('#twelve_board').val();
			var twelvep_group = $('input[name="twelvepGroup"]:checked').val();

			var college = $('#college').val();
			var course = $('#course').val();
			var gyear = $('#gyear').val();
			var city_study = $('#city_study').val();
			var ug_cgpagroup = $('input[name="ugCgpaGroup"]:checked').val();
			var ug_pergroup = $('input[name="ugPerGroup"]:checked').val(); 

			var e_exam = $('#s_exam').val();
			var e_score = $('#e_score').val(); 

			
			var exp_y_n = $('input[name="expGroup"]:checked').val();
			var yexp_group = $('input[name="yexpGroup"]:checked').val();


			//var city_job = $('#city_job').val();
	
			// Family Details
			var fathersname = $('#f_name').val();
			var fathersoccupation = $('input[name="occupationGroup"]:checked').val();
	
			var mothersname = $('#m_name').val();
			var mothersoccupation = $('input[name="moccupationGroup"]:checked').val();
			var familyincome = $('input[name="mincomeGroup"]:checked').val();
			// JSON Object
			var jsonObj = {
				"borrowerData": {
					"borrowerName": name,
					//"age": age,
					//"currentCityState": city,
					"school": school,
					// "school_marks": marks1,
					"tenthmarks":cgpa_group*10 || tenp_group,
					"tenthschool": tenth_board,

					"twelthschool": twelth_board,
					"twelthmarks": twelvep_group,
					"degree": course,
					"collegeName": college,
					"collagemarks": ug_pergroup || ug_cgpagroup*10,
					"ugcollegeCity": city_study,
					"collegeyear": gyear,

					"experience": exp_y_n,
            		"year": yexp_group,
				},
				"testScoreData": [
					{
						"testName": e_exam,
						"testScore": e_score
					}
				],
				"parentData": [
					{
						"parentRelation": "father",
						"parentName": fathersname,
						"parentOccupation": fathersoccupation,
						//"parentIncome": fathersincome
					},
					{
						"parentRelation": "mother",
						"parentName": mothersname,
						"parentOccupation": mothersoccupation,
						"parentIncome": familyincome
					}
				]
			}
	
			console.log('save details')
			var $forms = $('#msform'),
				data = jsonObj,
				url = '/overviewdata/' + leadId;
			console.log(data)
			$.ajax({
				type: "POST",
				url: url,
				dataType: "json",
				data: data, // serializes the form's elements.
				success: function (result) {
					console.log(result)
					if (result.message == 'Success') {
						//alert("Your data is succesfuly submitted.")
						// $('.preform').modal('hide');
						// $('.success').modal('show');
					} else {
						console.log('error');
					}
				},
				error: function (error) {
					console.log('errror', error)
				}
			});
		
	}

function refreshPage(){
	window.location.reload();
} 

function preapprovalsignup() {
	// $('.preform').modal('show');
	$('.form-data').modal('hide');

	var $form = $('#preApp'),
		data = $form.serialize(),
		urlss = '/sign-up';

	console.log(data)
	var mobile = $("#mobile1").val();
	var otp = '';
        for(var i=1; i<5; i++){
            otp = otp+$("#otpbox"+i).val();
    		}
	var datas = "mobile=" + mobile+"&otp="+otp;
	console.log(otp)
        $.ajax({
            type: 'POST',
            url: '/otpverify',
            dataType: "json",
            data: datas,
            success: function (result) {
				if (result['type'] == 'success') {
					$.ajax({
						type: "POST",
						url: urlss,
						dataType: "json",
						data: data, // serializes the form's elements.
						success: function (result) {
							console.log(result);
							if (result.status == 'success') {
								console.log("success")
								$('#otp-modal').modal('hide');
								
								console.log(result.lead_id_crm)
								localStorage.setItem("lead_id_crm", result.lead_id_crm);
								//var leadId = result.lead_id_crm;
								//saveDetails(result.lead_id_crm)
								// Prefill form
								// sessionStorage.reloadAfterPageLoad = true;
								// window.location.reload();
								// if ( sessionStorage.reloadAfterPageLoad ) {
								// 	alert( "Hello world" );
								// 	sessionStorage.reloadAfterPageLoad = false;
								// }

								// $(window).bind("load", function() {
								// 	alert("Window Loaded");
								//  });


								$('.preform').modal('show');
								preFillData()
								// End prefill form
							} else {
								console.log('error');
							}
						}
					})
				}else {
                    $('#login-err').removeClass('hide');
                    return false;
                }
					}
				});

	// /* Send the data using post */
	// var posting = $.post(url, data);
	// 	console.log(data)
	// /* Put the results in a div */
	// posting.done(function (data) {
	// 	console.log("success")
	// }); 
}
let tenthBoard = [
	{
		"id": "1",
		"boardAbbreviation": "CBSE",
		"boardName": "Central Board of Secondary Education"
	},
	{
		"id": "2",
		"boardAbbreviation": "ICSE",
		"boardName": "Indian Certificate of Secondary Education"
	},
	{
		"id": "3",
		"boardAbbreviation": "BSEAP",
		"boardName": "Board of Secondary Education"
	},
	{
		"id": "4",
		"boardAbbreviation": "BSEB",
		"boardName": "Bihar School Examination Board"
	},
	{
		"id": "5",
		"boardAbbreviation": "BHSIEUP",
		"boardName": "Board of High School and Intermediate Education Uttar Pradesh"
	},
	{
		"id": "6",
		"boardAbbreviation": "SEBA",
		"boardName": "Board of Secondary Education"
	},
	{
		"id": "7",
		"boardAbbreviation": "MPBSE",
		"boardName": "Board of Secondary Education"
	},
	{
		"id": "8",
		"boardAbbreviation": "BSE",
		"boardName": "Board of Secondary Education"
	},
	{
		"id": "9",
		"boardAbbreviation": "BSER",
		"boardName": "Board of Secondary Education Rajasthan"
	},
	{
		"id": "10",
		"boardAbbreviation": "CGSOS",
		"boardName": "Chhattisgarh State Open School"
	},
	{
		"id": "11",
		"boardAbbreviation": "CHSE (O)",
		"boardName": "Council of Higher Secondary Education"
	},
	{
		"id": "12",
		"boardAbbreviation": "GBSHSE",
		"boardName": "Goa Board of Secondary & Higher Secondary Education"
	},
	{
		"id": "13",
		"boardAbbreviation": "HBSE",
		"boardName": "Haryana Board of School Education"
	},
	{
		"id": "14",
		"boardAbbreviation": "HPBOSE",
		"boardName": "Himachal Pradesh Board of School Education"
	},
	{
		"id": "15",
		"boardAbbreviation": "JKSBOSE",
		"boardName": "Jammu and Kashmir State Board of School Education"
	},
	{
		"id": "16",
		"boardAbbreviation": "KSEEB",
		"boardName": "Karnataka Secondary Education Examination Board"
	},
	{
		"id": "17",
		"boardAbbreviation": "DHSEKerala",
		"boardName": "Kerala Higher Secondary Examination Board"
	},
	{
		"id": "18",
		"boardAbbreviation": "MSBSHSE",
		"boardName": "Maharashtra State Board of Secondary and Higher Secondary Education"
	},
	{
		"id": "19",
		"boardAbbreviation": "MBOSE",
		"boardName": "Meghalaya Board of School Education"
	},
	{
		"id": "20",
		"boardAbbreviation": "MBSE",
		"boardName": "Mizoram Board of School Education"
	},
	{
		"id": "21",
		"boardAbbreviation": "NBSE",
		"boardName": "Nagaland Board of School Education"
	},
	{
		"id": "22",
		"boardAbbreviation": "PSEB",
		"boardName": "Punjab School Education Board "
	},
	{
		"id": "23",
		"boardAbbreviation": "TSBIE",
		"boardName": "Telangana State Board of Intermediate Education"
	},
	{
		"id": "25",
		"boardAbbreviation": "TBSE",
		"boardName": "Tripura Board of Secondary Education "
	},
	{
		"id": "26",
		"boardAbbreviation": "UBSE",
		"boardName": "Uttarakhand Board of School Education"
	},
	{
		"id": "28",
		"boardAbbreviation": "WBCHSE",
		"boardName": "West Bengal Council of Higher Secondary Education"
	}
]

let extraBoard = [
	{
		"id": "29",
		"boardAbbreviation": "TSBIE",
		"boardName": "Telangana State Board of Intermediate Education"
	},
	{
		"id": "30",
		"boardAbbreviation": "WBCHSE",
		"boardName": "West Bengal Council of Higher Secondary Education"
	},
	{
		"id": "31",
		"boardAbbreviation": "CISCE",
		"boardName": "Council for the Indian School Certificate Examinations"
	}
]




