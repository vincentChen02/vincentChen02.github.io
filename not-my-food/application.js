System.register([], function (_export, _context) {
  "use strict";

  var cc, Application;
  function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
  function _classCallCheck(instance, Constructor) { if (!(instance instanceof Constructor)) { throw new TypeError("Cannot call a class as a function"); } }
  function _defineProperties(target, props) { for (var i = 0; i < props.length; i++) { var descriptor = props[i]; descriptor.enumerable = descriptor.enumerable || false; descriptor.configurable = true; if ("value" in descriptor) descriptor.writable = true; Object.defineProperty(target, _toPropertyKey(descriptor.key), descriptor); } }
  function _createClass(Constructor, protoProps, staticProps) { if (protoProps) _defineProperties(Constructor.prototype, protoProps); if (staticProps) _defineProperties(Constructor, staticProps); Object.defineProperty(Constructor, "prototype", { writable: false }); return Constructor; }
  function _toPropertyKey(arg) { var key = _toPrimitive(arg, "string"); return typeof key === "symbol" ? key : String(key); }
  function _toPrimitive(input, hint) { if (_typeof(input) !== "object" || input === null) return input; var prim = input[Symbol.toPrimitive]; if (prim !== undefined) { var res = prim.call(input, hint || "default"); if (_typeof(res) !== "object") return res; throw new TypeError("@@toPrimitive must return a primitive value."); } return (hint === "string" ? String : Number)(input); }
  return {
    setters: [],
    execute: function () {
      _export("Application", Application = /*#__PURE__*/function () {
        function Application() {
          _classCallCheck(this, Application);
          this.settingsPath = 'src/settings.json?v=4d82090d4004';
          this.showFPS = false;
        }
        _createClass(Application, [{
          key: "init",
          value: function init(engine) {
            cc = engine;
            cc.game.onPostBaseInitDelegate.add(this.onPostInitBase.bind(this));
            cc.game.onPostSubsystemInitDelegate.add(this.onPostSystemInit.bind(this));
          }
        }, {
          key: "onPostInitBase",
          value: function onPostInitBase() {
            // cc.settings.overrideSettings('assets', 'server', '');
            // do custom logic
          }
        }, {
          key: "onPostSystemInit",
          value: function onPostSystemInit() {
            // do custom logic
          }
        }, {
          key: "start",
          value: function start() {
            return cc.game.init({
              debugMode: false ? cc.DebugMode.INFO : cc.DebugMode.ERROR,
              settingsPath: this.settingsPath,
              overrideSettings: {
                /* kitchen frame start */
                screen: {exactFitScreen: (function fitMobileScreen(cc){
    const frame=document.getElementById('GameDiv');
    const touch=navigator.maxTouchPoints>0||'ontouchstart' in window||
        (window.matchMedia&&window.matchMedia('(pointer: coarse)').matches);
    const small=Math.min(screen.width,screen.height,innerWidth,innerHeight)<=540;
    if(!frame||!(cc.sys.isMobile||touch||small&&innerHeight>innerWidth))return true;
    const vv=window.visualViewport,root=document.documentElement;
    const dv=document.createElement('div');
    dv.style.cssText='position:fixed;left:0;top:0;visibility:hidden;pointer-events:none;width:100dvw;height:100dvh';
    document.body.appendChild(dv);
    root.style.overflow=document.body.style.overflow='hidden';
    // Signal before the first gesture that dragging the play surface is game input.
    root.style.overscrollBehavior=document.body.style.overscrollBehavior='none';
    frame.style.touchAction='none';
    frame.style.setProperty('-webkit-touch-callout','none');
    frame.style.position='absolute';
    frame.style.transformOrigin='0 0';
    function shortest(...sizes){
        return Math.floor(Math.min(...sizes.filter(s=>s>0)));
    }
    // Native overlays are outside the DOM. Allow a local correction even if
    // every dimension the host reports agrees but its bottom edge is cropped.
    // Independent portrait and landscape corrections, reset on reload.
    const modes=[0,0];
    let tallPreviewWidth=0;
    const axis=()=>innerWidth<=innerHeight?0:1;
    // The button itself belongs to the game and doesn't depend on overlaid HTML.
    const labels=['缩屏','再缩','铺满','自动'];
    window.kitchenScreen={
        caption:labels[0],
        next(){
            const i=axis();
            modes[i]=(modes[i]+1)%labels.length;
            sync();
        }
    };
    function layout(){
        const rotated=axis()===0,adjustment=modes[axis()];
        const zoomed=vv&&vv.scale>1.01;
        const w=shortest(innerWidth,root.clientWidth,dv.clientWidth,!zoomed&&vv&&vv.width);
        let h=shortest(innerHeight,root.clientHeight,dv.clientHeight,!zoomed&&vv&&vv.height);
        if(!isFinite(w)||!isFinite(h))return;
        const x=Math.round(vv&&!zoomed?vv.offsetLeft:0),y=Math.round(vv&&!zoomed?vv.offsetTop:0);
        // A native file header may take up 99 CSS px even if *all* APIs
        // report 852. Use the short edge to cap portrait, regardless of URL,
        // browser name and standalone/fullscreen flags. Never stack deductions.
        let safe=h;
        if(rotated){
            safe=Math.min(h,Math.floor(w*1.90));
            tallPreviewWidth=h>w*2.02?w:0;
        }else if(tallPreviewWidth&&h>=tallPreviewWidth-1&&h<540&&w>h*2){
            // A rotated full-height report can still have the same native bar.
            safe=h-Math.min(99,Math.round(h*.26));
        }
        if(adjustment!==3)h=Math.floor(safe*[1,.92,.84][adjustment]);
        window.kitchenScreen.caption=labels[adjustment];
        const style=frame.style;
        style.top=y+'px';style.left=x+(rotated?w:0)+'px';
        style.width=(rotated?h:w)+'px';style.height=(rotated?w:h)+'px';
        style.transform=rotated?'rotate(90deg)':'rotate(0deg)';
    }
    // Run before Cocos handles a window resize. Toolbar-only changes can
    // arrive as visualViewport events with no matching window resize.
    function sync(){
        const previous=frame.style.width+' / '+frame.style.height;
        layout();
        if(previous!==frame.style.width+' / '+frame.style.height)window.dispatchEvent(new Event('resize'));
    }
    layout();
    window.addEventListener('resize',layout,true);
    if(vv){vv.addEventListener('resize',sync);vv.addEventListener('scroll',sync);}
    if(window.ResizeObserver)new ResizeObserver(sync).observe(dv);
    window.addEventListener('pageshow',sync);
    document.addEventListener('fullscreenchange',sync);
    document.addEventListener('webkitfullscreenchange',sync);
    window.addEventListener('orientationchange',()=>{setTimeout(sync,80);setTimeout(sync,400);});
    return false;
})(cc)},
                /* kitchen frame end */
                // assets: {
                //      preloadBundles: [{ bundle: 'main', version: 'xxx' }],
                // }
                profiling: {
                  showFPS: this.showFPS
                }
              }
            }).then(function () {
              return cc.game.run();
            });
          }
        }]);
        return Application;
      }());
    }
  };
});