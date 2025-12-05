  $(document).ready(function() {
      
     /* LISTING PAGE FILTER OPTIONS PLACEHOLDER */
    //$('.emicountry').SumoSelect({search: true, searchText: 'Select Country.'});
    //$('.course').SumoSelect({search: true, searchText: 'Select Course'});
    //$('#search_college').SumoSelect({search: true, searchText: 'Type a College Name'});
    $('#location').SumoSelect({search:true, searchText:'College Location'});
    $('#stream').SumoSelect({search:true,searchText:'Type Stream'});
    $('#substream').SumoSelect({search:false,searchText:'Type Substream'});
    $('#exam').SumoSelect({search:true,searchText:'Type Exam Name'});
    $('.emicollege').SumoSelect({search:true,searchText:'Type College Name'});
    $('#fee').SumoSelect({search: false, searchText: 'Select Fee Range'});
    $('#type').SumoSelect({search: false, searchText: 'Select College Type'});
    $('#country').SumoSelect({search: true, searchText: 'Type Country Name'});
    //$('.courses').SumoSelect({search: true, placeholder: 'Select course'});
      
    // Set the Options for "Bloodhound" suggestion engine
    /*var engine = new Bloodhound({
        remote: {

            url: '/find?q=%QUERY%',
            wildcard: '%QUERY%'
        },

        datumTokenizer: Bloodhound.tokenizers.whitespace('college_name'),
        queryTokenizer: Bloodhound.tokenizers.whitespace
    });

    engine.initialize();

    $('#search-college').typeahead({
        hint: false,
        highlight: true,
        minLength: 1,
        showHintOnFocus:true,
    }, {
        source: engine.ttAdapter(),
        name: 'engine',
        limit:100,
        templates: {
            empty: [
                       '<div class="list-group-item">Nothing found.</div>'
                    ],
    
            suggestion: function (data) {
                var str='';
                str += '<div>' + data + '</div>';
                return str;
            }
        }
    });*/
});



window.reachedEnd = false;

function checkEndView(){
    var checkStatus =  isElementInViewport ($('#load'));
    if(checkStatus && window.reachedEnd == false){
      loaddata();  
    }
}

function isElementInViewport (el) {

    //special bonus for those using jQuery
    if (typeof jQuery === "function" && el instanceof jQuery) {
        el = el[0];
    }

    var rect = el.getBoundingClientRect();

    return (
        rect.top >= 0 &&
        rect.left >= 0 &&
        rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) && /*or $(window).height() */
        rect.right <= (window.innerWidth || document.documentElement.clientWidth) /*or $(window).width() */
    );
}

var myTimer = setInterval(function(){ checkEndView(); }, 2000);





function loaddata(){
  var location = document.getElementById('location').value;
  var stream = document.getElementById('stream').value;
  var substream = document.getElementById('substream').value;
  var fee = document.getElementById('fee').value;
  var country = document.getElementById('country').value;
  var type = document.getElementById('type').value;
  var exam = document.getElementById('exam').value;
  var sort = document.getElementById('sort').value;
  var end = document.getElementById('load').name;
  
  var streamName = stream.toLowerCase();
    streamName = streamName.replace(/ /g,'-');
  var countryName = country.toLowerCase();
    countryName = countryName.replace(/ /g,'-');
  document.getElementById('load').innerHTML = "Loading...";
  
  $.ajax({
    type: 'POST',
    cache: false,
    url: '/education-loan/'+country+'/'+streamName+'-colleges/load-more',
    data: {
     location:location,
     stream:streamName,
     substream:substream,
     fee:fee,
     country:country,
     type:type,
     exam:exam,
     sort:sort,
     bool: 1,
     end:end
    },
    success: function (response) {
        if(response !=''){
          $('#listingDiv').append(response);
          document.getElementById('load').innerHTML = "Loading...";
        }
        else
        {
          $('#load').html('NO MORE DATA');
          window.reachedEnd = true;
        }
    }
  });
}





$.ajaxSetup({
    headers: {
        'X-CSRF-TOKEN': $('meta[name="csrf-token"]').attr('content')
    }
});
/*
$('#search-college').on('typeahead:selected', function (e, datum) {
    var elm = datum;
    var $slug = '';
    var trimmed = $.trim(elm);
    $slug = trimmed.replace(/'/,'').
    replace(/[^a-z0-9-]/gi, '-').
    replace(/-+/g, '-').
    replace(/^-|-$/g, '');
    $slug= $slug.toLowerCase();
    window.location.href = "/"+$slug+"/education-loan";

});
*/

$('#sort').change(function(){
 
  document.getElementById('loading-filter').style.display='block';
  var sort = this.value;
	var location = document.getElementById('location').value;
	var stream = document.getElementById('stream').value;
	var substream = document.getElementById('substream').value;
	var fee = document.getElementById('fee').value;
	var country = document.getElementById('country').value;
	var type = document.getElementById('type').value;
	var exam = document.getElementById('exam').value;
	var streamName = stream.toLowerCase();
    streamName = streamName.replace(/ /g,'-');
  var countryName = country.toLowerCase();
  countryName = countryName.replace(/ /g,'-');
  console.log('here');
	$.ajax({
      type: 'POST',
      url: '/education-loan/'+countryName+'/'+streamName+'-colleges-ajax',
     
      data: {
        location:location,
        stream:stream,
        substream:substream,
        fee:fee,
        country:country,
        type:type,
        exam:exam,
        sort:sort,
      },
      success:function(response)
      {   
        document.getElementById('loading-filter').style.display='none';
      	$('#listingDiv').empty();
      	$('#listingDiv').html(response);
        var myLazyLoad = new LazyLoad();
	    }
	});
        
       
        
        
        
});

$('#location').change(function(){
  document.getElementById('loading-filter').style.display='block';
	var location = this.value;
	var stream = document.getElementById('stream').value;
	var substream = document.getElementById('substream').value;
	var fee = document.getElementById('fee').value;
	var country = document.getElementById('country').value;
	var type = document.getElementById('type').value;
	var exam = document.getElementById('exam').value;
	var streamName = stream.toLowerCase();
    streamName = streamName.replace(/ /g,'-');
  var countryName = country.toLowerCase();
  countryName = countryName.replace(/ /g,'-');
  var sort = document.getElementById('sort').value;
	$.ajax({
        type: 'POST',
        url: '/education-loan/'+countryName+'/'+streamName+'-colleges-ajax',
       
        data: {
          location:location,
          stream:stream,
          substream:substream,
          fee:fee,
          country:country,
          type:type,
          exam:exam,
          sort:sort
        },
        success:function(response)
        {   
          document.getElementById('loading-filter').style.display='none';
        	$('#listingDiv').empty();
        	$('#listingDiv').html(response);
                var myLazyLoad = new LazyLoad();
		}
	});
});

$('#stream').change(function(){
	var stream = this.value;
 var substream = document.getElementById('substream').value;
 var location = document.getElementById('location').value;
 var fee = document.getElementById('fee').value;
 var country = document.getElementById('country').value;
 var type = document.getElementById('type').value;
 var exam = document.getElementById('exam').value;
 var streamName = stream.toLowerCase();
   streamName = streamName.replace(/ /g,'');
 var substreamName = substream.toLowerCase();
   substreamName = substreamName.replace(/ /g,'');
 var countryName = country.toLowerCase();
   countryName = countryName.replace(/ /g,'');
 var sort = document.getElementById('sort').value;
   document.getElementById('loading-filter').style.display='block';
 $.ajax({
       type: 'POST',
       url: '/education-loan/'+countryName+'/'+streamName+'-colleges-ajax',
       data: {
         location:location,
         stream:stream,
         substream:substream,
         fee:fee,
        country:country,
         type:type,
         exam:exam,
         sort:sort
       },
       success:function(response)
       {   
         document.getElementById('loading-filter').style.display='none';
       	$('#listingDiv').empty();
       	$('#listingDiv').html(response);
         window.history.pushState(response,"fff",'/education-loan/'+countryName+'/'+streamName+'-colleges');
       }
 });
});


// $('#stream').change(function(){
// 	var country = document.getElementById('country').value;;
//   var streamName = document.getElementById('stream').value;
  
//   streamName = streamName.toLowerCase();
//   streamName = streamName.replace(/ /g,'-');
//   var countryName = country.toLowerCase();
//   countryName = countryName.replace(/ /g,'-');
//   window.location.href = '/education-loan/'+countryName+'/'+streamName+'-colleges';
// });







$('#substream').change(function(){
	var substream = this.value;
	var stream = document.getElementById('stream').value;
	var location = document.getElementById('location').value;
	var fee = document.getElementById('fee').value;
	var country = document.getElementById('country').value;
	var type = document.getElementById('type').value;
	var exam = document.getElementById('exam').value;
	var streamName = stream.toLowerCase();
    streamName = streamName.replace(/ /g,'-');
  var substreamName = substream.toLowerCase();
    substreamName = substreamName.replace(/ /g,'');
  var countryName = country.toLowerCase();
    countryName = countryName.replace(/ /g,'-');
    document.getElementById('loading-filter').style.display='block';
      var sort = document.getElementById('sort').value;

    
	$.ajax({
        type: 'POST',
        url: '/education-loan/'+countryName+'/'+streamName+'-colleges-ajax',
        data: {
          location:location,
          stream:stream,
          substream:substream,
          fee:fee,
         country:country,
          type:type,
          exam:exam,
          sort:sort
        },
        success:function(response)
        {   
            document.getElementById('loading-filter').style.display='none';
        	$('#listingDiv').empty();
        	$('#listingDiv').html(response);
                var myLazyLoad = new LazyLoad();
          // window.history.pushState(response,"f44",'/education-loan-new/'+countryName+'/'+streamName+'/'+substreamName+'-colleges');
		}
	});
});

$('#fee').change(function(){
    
  document.getElementById('loading-filter').style.display='block';
	var fee = this.value;
	var stream = document.getElementById('stream').value;
	var substream = document.getElementById('substream').value;
	var location = document.getElementById('location').value;
	var country = document.getElementById('country').value;
	var type = document.getElementById('type').value;
	var exam = document.getElementById('exam').value;
	var streamName = stream.toLowerCase();
    streamName = streamName.replace(/ /g,'-');
var sort = document.getElementById('sort').value;
	$.ajax({
        type: 'POST',
        url: '/education-loan/'+country+'/'+streamName+'-colleges-ajax',
        data: {
          location:location,
          stream:stream,
          substream:substream,
          fee:fee,
          country:country,
          type:type,
          exam:exam,
          sort:sort
        },
        success:function(response)
        {   
           document.getElementById('loading-filter').style.display='none';
        	$('#listingDiv').empty();
        	$('#listingDiv').html(response);
                var myLazyLoad = new LazyLoad();
		}
	});
});

$('#country').change(function(){
var country = this.value;
var streamName = document.getElementById('stream').value;
 
 
 
 
  streamName = streamName.toLowerCase();
  streamName = streamName.replace(/ /g,'-');
  var countryName = country.toLowerCase();
  countryName = countryName.replace(/ /g,'-');
  window.location.href = '/education-loan/'+countryName+'/'+streamName+'-colleges';
});


$('#type').change(function(){
  document.getElementById('loading-filter').style.display='block';
	var type = this.value;
	var stream = document.getElementById('stream').value;
	var substream = document.getElementById('substream').value;
	var fee = document.getElementById('fee').value;
	var country = document.getElementById('country').value;
	var location = document.getElementById('location').value;
	var exam = document.getElementById('exam').value;
	var streamName = stream.toLowerCase();
    streamName = streamName.replace(/ /g,'-');
 var sort = document.getElementById('sort').value;   
    
	$.ajax({
        type: 'POST',
        url: '/education-loan/'+country+'/'+streamName+'-colleges-ajax',
        data: {
          location:location,
          stream:stream,
          substream:substream,
          fee:fee,
          country:country,
          type:type,
          exam:exam,
          sort:sort
        },
        success:function(response)
        {   
          document.getElementById('loading-filter').style.display='none';
        	$('#listingDiv').empty();
        	$('#listingDiv').html(response);
                var myLazyLoad = new LazyLoad();
		}
	});
        
        
});

$('#exam').change(function(){
  document.getElementById('loading-filter').style.display='block';
	var exam = this.value;
	var stream = document.getElementById('stream').value;
	var substream = document.getElementById('substream').value;
	var fee = document.getElementById('fee').value;
	var country = document.getElementById('country').value;
	var type = document.getElementById('type').value;
	var location = document.getElementById('location').value;
	var streamName = stream.toLowerCase();
    streamName = streamName.replace(/ /g,'-');
    var sort = document.getElementById('sort').value;
    
	$.ajax({
        type: 'POST',
        url: '/education-loan/'+country+'/'+streamName+'-colleges-ajax',
        data: {
          location:location,
          stream:stream,
          substream:substream,
          fee:fee,
          country:country,
          type:type,
          exam:exam,
          sort:sort
        },
        success:function(response)
        {   
            
          document.getElementById('loading-filter').style.display='none';
        	$('#listingDiv').empty();
        	$('#listingDiv').html(response);
                var myLazyLoad = new LazyLoad();

		}
	});
});