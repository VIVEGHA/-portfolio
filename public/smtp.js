/* SmtpJS.com - v3.0.0 */
var Email = {
    send: function (a) {
        return new Promise(function (resolve, reject) {
            a.nocache = (new Date).getTime();
            a.Action = "Send";
            var d = JSON.stringify(a);
            Email.ajaxPost("https://smtpjs.com/v3/smtpjs.aspx", d, function (e) {
                resolve(e);
            });
        });
    },
    ajaxPost: function (a, b, c) {
        var d = Email.createCORSRequest("POST", a);
        d.setRequestHeader("Content-type", "application/x-www-form-urlencoded");
        d.onload = function () {
            var a = d.responseText;
            if (c != null) c(a);
        };
        d.send(b);
    },
    ajax: function (a, b) {
        var c = Email.createCORSRequest("GET", a);
        c.onload = function () {
            var a = c.responseText;
            if (b != null) b(a);
        };
        c.send();
    },
    createCORSRequest: function (a, b) {
        var c = new XMLHttpRequest;
        if ("withCredentials" in c) {
            c.open(a, b, true);
        } else if (typeof XDomainRequest != "undefined") {
            c = new XDomainRequest;
            c.open(a, b);
        } else {
            c = null;
        }
        return c;
    }
};

if (typeof window !== "undefined") {
    window.Email = Email;
}
