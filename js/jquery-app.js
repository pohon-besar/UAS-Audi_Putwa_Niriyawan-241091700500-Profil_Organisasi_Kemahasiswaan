/* Bagian jQuery: selector, .text/.html/.val, .append/.remove, efek, event, .on() dan AJAX */

// Notifikasi (efek fadeIn/fadeOut) dipakai juga oleh script.js
function tampilNotif(pesan, tipe) {
  $("#notif")
    .removeClass("ok err")
    .addClass(tipe)
    .text(pesan)
    .prop("hidden", false)
    .stop(true, true)
    .hide()
    .fadeIn(250)
    .delay(3000)
    .fadeOut(400);
}

$(function () {
  // Menu mobile: event click + efek slideToggle
  $("#menuToggle").click(function () {
    $("#menuNav").slideToggle(200);
  });
  $("#menuNav a").click(function () {
    if ($(window).width() <= 760) {
      $("#menuNav").slideUp(150);
    }
  });
  $(window).on("resize", function () {
    if ($(window).width() > 760) {
      $("#menuNav").removeAttr("style");
    }
  });

  // Hitung karakter alasan: event keyup + .val() + .text()
  $("#alasan").keyup(function () {
    $("#sisaKarakter").text(200 - $(this).val().length);
  });

  // Fokus dan blur pada input formulir
  $("#formAnggota input")
    .focus(function () {
      $(this).removeClass("invalid");
    })
    .blur(function () {
      $(this).val($.trim($(this).val()));
    });

  // Efek hover kartu (mouseenter, mouseleave) untuk elemen dinamis memakai .on()
  $(document)
    .on("mouseenter", ".card", function () {
      $(this).addClass("hover");
    })
    .on("mouseleave", ".card", function () {
      $(this).removeClass("hover");
    });

  // ===== AJAX: ambil data kegiatan dari file JSON =====
  function muatKegiatan(setelahDimuat) {
    $("#statusAjax").removeClass("ok err").text("Memuat data kegiatan...");
    $.get(
      "js/kegiatan.json",
      function (data) {
        $("#daftarKegiatan").empty();
        $.each(data, function (i, k) {
          var kartu = $('<article class="card"></article>')
            .attr("data-cari", (k.judul + " " + k.kategori).toLowerCase())
            .attr("data-judul", k.judul)
            .attr("data-kategori", k.kategori);
          kartu.append($('<span class="tag"></span>').text(k.kategori));
          kartu.append($("<h3></h3>").text(k.judul));
          kartu.append(
            $('<p class="meta"></p>').text(k.tanggal + " di " + k.lokasi),
          );
          kartu.append($('<p class="detail"></p>').text(k.deskripsi));
          kartu.append(
            '<button type="button" class="btn-detail">Lihat detail</button>',
          );
          kartu.append(
            '<button type="button" class="btn-tutup">Sembunyikan</button>',
          );
          $("#daftarKegiatan").append(kartu);
        });
        $("#statusAjax")
          .addClass("ok")
          .text("Berhasil memuat " + data.length + " kegiatan.");
        if (typeof setelahDimuat === "function") {
          setelahDimuat();
        }
      },
      "json",
    ).fail(function (xhr) {
      $("#statusAjax")
        .addClass("err")
        .html(
          "<strong>Gagal memuat data.</strong> Jalankan website lewat server lokal atau GitHub Pages (kode " +
            xhr.status +
            ").",
        );
    });
  }

  $("#btnMuat").click(function () {
    muatKegiatan(function () {
      cariKegiatan();
    });
  });

  // .on() untuk tombol pada kartu yang dibuat dinamis
  $("#daftarKegiatan")
    .on("click", ".btn-detail", function () {
      var detail = $(this).siblings(".detail");
      detail.slideToggle(200);
      $(this).text(
        $(this).text() === "Lihat detail" ? "Tutup detail" : "Lihat detail",
      );
    })
    .on("click", ".btn-tutup", function () {
      $(this)
        .closest(".card")
        .fadeOut(300, function () {
          $(this).remove();
        });
    });

  // Pencarian kegiatan berdasarkan judul atau kategori
  function cariKegiatan() {
    var kata = $("#cari").val().toLowerCase().trim();
    var jumlah = 0;

    $("#daftarKegiatan .card").each(function () {
      var cocok = kata === "" || $(this).attr("data-cari").indexOf(kata) !== -1;
      $(this).toggle(cocok);
      if (cocok) jumlah++;
    });

    if (kata !== "") {
      $("#statusAjax")
        .removeClass("err")
        .addClass("ok")
        .text(
          jumlah +
            ' kegiatan ditemukan untuk "' +
            $("#cari").val().trim() +
            '".',
        );
    } else if ($("#daftarKegiatan .card").length > 0) {
      $("#statusAjax")
        .removeClass("err")
        .addClass("ok")
        .text(
          "Berhasil memuat " + $("#daftarKegiatan .card").length + " kegiatan.",
        );
    }
  }

  $("#cari").on("keyup input", function () {
    if ($("#daftarKegiatan .card").length === 0) {
      muatKegiatan(cariKegiatan);
    } else {
      cariKegiatan();
    }
  });
});
