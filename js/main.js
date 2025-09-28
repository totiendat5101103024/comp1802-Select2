$(document).ready(function () {
            $('#city-select2').select2({
            });
        });

$(document).ready(function () {
            $('#city-select3').select2({
              tags: true,
            });
        });

$(document).ready(function () {
            $('#city-select4').select2({
            });
        }); 

$(document).ready(function () {
  const $selectNormal = $('#city-normal');   // Select thường
  const $select2 = $('#city-select2');       // Select có Select2

  
  $selectNormal.append(new Option('-- Đang tải dữ liệu --', ''));
  $select2.append(new Option('-- Đang tải dữ liệu --', ''));

  
  fetch('https://provinces.open-api.vn/api/?depth=1')
    .then(res => res.json())
    .then(data => {
      
      $selectNormal.empty();
      $select2.empty();

      
      $selectNormal.append(new Option('Chọn tỉnh/thành...', ''));
      $select2.append(new Option('-- Chọn tỉnh/thành --', ''));

    
      data.forEach(province => {
        const opt = new Option(province.name, province.code);
        $selectNormal.append(opt.cloneNode(true)); // clone để dùng cho select khác
        $select2.append(opt);
      });

      
      $select2.select2({
        placeholder: 'Chọn tỉnh/thành...',
        allowClear: true,
        width: '100%'
      });
    })
    .catch(err => {
      console.error('Lỗi API:', err);
      $selectNormal.empty().append(new Option('Không tải được dữ liệu', ''));
      $select2.empty().append(new Option('Không tải được dữ liệu', ''));
    });
});



