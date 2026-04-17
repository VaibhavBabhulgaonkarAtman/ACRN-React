$(document).ready(function () {
    $('.dashboard').hide().eq(0).show();
    $('.dash-tabs li').click(function () {
        let index = $(this).index();
        $('.dash-tabs li').removeClass('active');
        $(this).addClass('active');
        $('.dashboard').hide();
        $('.dashboard').eq(index).show();
    });

});