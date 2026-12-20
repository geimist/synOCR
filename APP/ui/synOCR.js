Ext.namespace("SYNO.SDS.synOCR.Utils");

Ext.define("SYNO.SDS.synOCR.Application", {
    extend: "SYNO.SDS.AppInstance",
    appWindowName: "SYNO.SDS.synOCR.MainWindow",
    constructor: function() {
        this.callParent(arguments);
    }
});

Ext.define("SYNO.SDS.synOCR.MainWindow", {
    extend: "SYNO.SDS.AppWindow",
    constructor: function(a) {
        this.appInstance = a.appInstance;
        SYNO.SDS.synOCR.MainWindow.superclass.constructor.call(this, Ext.apply({
            layout: "fit",
            resizable: true,
            cls: "syno-app-win",
            maximizable: true,
            minimizable: true,
            showHelp: false,
            width: 1152,
            height: 768,
            html: SYNO.SDS.synOCR.Utils.getMainHtml()
        }, a));
        SYNO.SDS.synOCR.Utils.ApplicationWindow = this;
    },

    // Called from the page inside the iframe (see index.cgi): clicks inside an iframe
    // never bubble up to the DSM document, so the page asks its window to come forward.
    // bringToFront() alone is a no-op while this window is already the WindowGroup's
    // active window, even if another window was placed above it. Lift the element
    // z-index after reordering. Do not call toFront(): it also focus()es the Ext
    // window and pulls the cursor out of an input in the iframe.
    raiseWindow: function() {
        var mgr = (window.SYNO && SYNO.SDS && SYNO.SDS.WindowMgr && SYNO.SDS.WindowMgr.bringToFront)
            ? SYNO.SDS.WindowMgr
            : this.manager;
        if (mgr && mgr.bringToFront) {
            mgr.bringToFront(this);
        }
        var maxZ = 0;
        var nodes = document.querySelectorAll(".x-window, .syno-app-win");
        for (var i = 0; i < nodes.length; i++) {
            var z = parseInt(window.getComputedStyle(nodes[i]).zIndex, 10);
            if (z > maxZ) {
                maxZ = z;
            }
        }
        if (this.setZIndex) {
            this.setZIndex(maxZ + 10);
        } else if (this.el) {
            this.el.setStyle("z-index", String(maxZ + 10));
        }
        if (mgr && mgr.getActive && mgr.getActive() !== this && this.setActive) {
            this.setActive(true);
        }
    },

    onOpen: function() {
        SYNO.SDS.synOCR.MainWindow.superclass.onOpen.apply(this, arguments);
    },

    onRequest: function(a) {
        SYNO.SDS.synOCR.MainWindow.superclass.onRequest.call(this, a);
    },

    onClose: function() {
        clearTimeout(SYNO.SDS.synOCR.TimeOutID);
        SYNO.SDS.synOCR.TimeOutID = undefined;
        SYNO.SDS.synOCR.MainWindow.superclass.onClose.apply(this, arguments);
        this.doClose();
        return true;
    }
});

Ext.apply(SYNO.SDS.synOCR.Utils, function() {
    return {
        getMainHtml: function() {
            // Timestamp must be inserted here to prevent caching of iFrame
            return '<iframe src="webman/3rdparty/synOCR/index.cgi?_ts=' + new Date().getTime() + '" title="react-app" style="width: 100%; height: 100%; border: none; margin: 0"/>';
        },
    }
}());
