import React, { useState } from 'react';
import {
  ArrowPreference,
  Badge,
  BasicComponent,
  BellIcon,
  BreadcrumbBar,
  Button,
  Card,
  Checkbox,
  CheckboxPreference,
  type CheckboxState,
  CircularProgressIndicator,
  ColorPicker,
  DropdownPreference,
  HeartIcon,
  HorizontalDivider,
  IconButton,
  InfiniteProgressIndicator,
  LinearProgressIndicator,
  ListPopup,
  LockIcon,
  MoreIcon,
  NumberPicker,
  OverlayBottomSheet,
  OverlayDialog,
  PullToRefresh,
  RadioButton,
  RadioButtonPreference,
  SearchBar,
  Slider,
  SliderPreference,
  SmallTitle,
  SparklesIcon,
  SpinnerPreference,
  StarIcon,
  Switch,
  SwitchPreference,
  TabRow,
  TabRowWithContour,
  Text,
  TextField,
  TopAppBar,
  TuneIcon,
  useMiuixTheme,
  useSnackbar,
  WifiIcon,
} from '../miuix';

export interface HomePageProps {
  scrollTop: number;
  overscrollY?: number;
  showTopAppBar: boolean;
}

const SEARCH_CATALOG = ['搜索栏', '基础组件', '开关', '复选框', '按钮', '标签行', '滑块', '文本输入', '进度指示器', '偏好项', '浮层对话框', '浮层底部面板', '取色器'];

export const HomeTopBarActions: React.FC<{ floating: boolean }> = ({ floating }) => {
  const { showSnackbar } = useSnackbar();
  const [optionsOpen, setOptionsOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const [sortIdx, setSortIdx] = useState(0);
  const [moreIdx, setMoreIdx] = useState(0);

  return (
    <>
      <div style={{ position: 'relative' }}>
        <IconButton
          floating={floating}
          aria-label="选项"
          onClick={() => {
            setOptionsOpen((v) => !v);
            setMoreOpen(false);
          }}
        >
          <TuneIcon size={22} />
        </IconButton>
        <ListPopup
          open={optionsOpen}
          onClose={() => setOptionsOpen(false)}
          items={[
            {
              label: '按拍摄日期排序',
              selected: sortIdx === 0,
              onClick: () => {
                setSortIdx(0);
                showSnackbar('已按拍摄日期排序');
              },
            },
            {
              label: '按添加日期排序',
              selected: sortIdx === 1,
              onClick: () => {
                setSortIdx(1);
                showSnackbar('已按添加日期排序');
              },
            },
          ]}
        />
      </div>
      <div style={{ position: 'relative' }}>
        <IconButton
          floating={floating}
          aria-label="更多"
          onClick={() => {
            setMoreOpen((v) => !v);
            setOptionsOpen(false);
          }}
        >
          <MoreIcon size={22} />
        </IconButton>
        <ListPopup
          open={moreOpen}
          onClose={() => setMoreOpen(false)}
          items={[
            {
              label: '选项 1',
              selected: moreIdx === 0,
              onClick: () => setMoreIdx(0),
            },
            {
              label: '选项 2',
              selected: moreIdx === 1,
              onClick: () => setMoreIdx(1),
            },
            {
              label: '显示底部提示',
              onClick: () =>
                showSnackbar('已显示 Miuix 底部提示', {
                  actionLabel: '撤销',
                  onAction: () => showSnackbar('已撤销'),
                }),
            },
          ]}
        />
      </div>
    </>
  );
};

export const HomePage: React.FC = () => {
  const { colorScheme, seedColor, setSeedColor } = useMiuixTheme();
  const { showSnackbar } = useSnackbar();

  // PullToRefresh
  const [refreshing, setRefreshing] = useState(false);

  // SearchBar
  const [query, setQuery] = useState('');

  // Switch & Checkbox & Radio
  const [sw1, setSw1] = useState(false);
  const [sw2, setSw2] = useState(true);
  const [cb1, setCb1] = useState<CheckboxState>(false);
  const [cb2, setCb2] = useState<CheckboxState>(true);
  const [cb3, setCb3] = useState<CheckboxState>('indeterminate');
  const [radioVal, setRadioVal] = useState(0);

  // Buttons
  const [cancelCount, setCancelCount] = useState(0);
  const [submitCount, setSubmitCount] = useState(0);

  // TabRow
  const [tab1, setTab1] = useState(0);
  const [tab2, setTab2] = useState(1);

  // Breadcrumb
  const [crumbs, setCrumbs] = useState(['根目录', 'Miuix', '组件', '首页']);

  // Slider
  const [sliderVal, setSliderVal] = useState(0.45);
  const [steppedSlider, setSteppedSlider] = useState(3);

  // TextField
  const [text1, setText1] = useState('');
  const [text2, setText2] = useState('MiuixDesign');

  // NumberPicker
  const [numVal, setNumVal] = useState(12);

  // Preferences
  const [prefSwitch, setPrefSwitch] = useState(true);
  const [prefCheck, setPrefCheck] = useState(false);
  const [prefSlider, setPrefSlider] = useState(65);
  const [dropdownIdx, setDropdownIdx] = useState(0);
  const [spinnerIdx, setSpinnerIdx] = useState(0);

  // Dialog & BottomSheet
  const [dialogOpen, setDialogOpen] = useState(false);
  const [sheetOpen, setSheetOpen] = useState(false);

  const cycleTriState = (cur: CheckboxState): CheckboxState =>
    cur === false ? true : cur === true ? 'indeterminate' : false;

  const suggestions = SEARCH_CATALOG.filter((item) =>
    item.toLowerCase().includes(query.trim().toLowerCase()),
  ).slice(0, 4);

  const handleRefresh = () => {
    setRefreshing(true);
    window.setTimeout(() => {
      setRefreshing(false);
      showSnackbar('已刷新 Miuix 组件列表');
    }, 900);
  };

  return (
    <>
      <PullToRefresh refreshing={refreshing} onRefresh={handleRefresh}>
        <div style={{ padding: '0 12px' }}>
          {/* SearchBar */}
          <SmallTitle text="搜索栏" style={{ paddingLeft: 16 }} />
          <div style={{ marginBottom: 12 }}>
            <SearchBar
              query={query}
              onQueryChange={setQuery}
              placeholder="搜索组件"
              suggestions={suggestions}
              onSuggestionSelect={(s) => showSnackbar(`已选择：${s}`)}
            />
          </div>

          {/* BasicComponent */}
          <SmallTitle text="基础组件" style={{ paddingLeft: 16 }} />
          <Card style={{ marginBottom: 12 }}>
            <BasicComponent
              startAction={<span style={{ fontSize: 15 }}>起始</span>}
              title="标题"
              summary="摘要"
              endActions={
                <>
                  <span>结束1</span>
                  <span>结束2</span>
                </>
              }
              onClick={() => showSnackbar('已点击基础组件')}
            />
            <HorizontalDivider style={{ margin: '0 16px', width: 'auto' }} />
            <BasicComponent
              startAction={<span style={{ fontSize: 15 }}>起始</span>}
              title="标题"
              summary="摘要（已禁用）"
              endActions={
                <>
                  <span>结束1</span>
                  <span>结束2</span>
                </>
              }
              disabled
            />
          </Card>

          {/* Switch */}
          <SmallTitle text="开关" style={{ paddingLeft: 16 }} />
          <Card insidePadding="14px 16px" style={{ marginBottom: 12 }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <Switch checked={sw1} onCheckedChange={setSw1} ariaLabel="关闭的开关" />
              <Switch checked={sw2} onCheckedChange={setSw2} ariaLabel="开启的开关" />
              <Switch checked={false} disabled ariaLabel="已禁用的关闭开关" />
              <Switch checked={true} disabled ariaLabel="已禁用的开启开关" />
            </div>
          </Card>

          {/* Checkbox */}
          <SmallTitle text="复选框" style={{ paddingLeft: 16 }} />
          <Card insidePadding="14px 16px" style={{ marginBottom: 12 }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <Checkbox
                state={cb1}
                onClick={() => setCb1((s) => cycleTriState(s))}
                ariaLabel="复选框 1"
              />
              <Checkbox
                state={cb2}
                onClick={() => setCb2((s) => cycleTriState(s))}
                ariaLabel="复选框 2"
              />
              <Checkbox
                state={cb3}
                onClick={() => setCb3((s) => cycleTriState(s))}
                ariaLabel="复选框（半选）"
              />
              <Checkbox state={false} disabled ariaLabel="已禁用的未选中复选框" />
              <Checkbox state={true} disabled ariaLabel="已禁用的已选中复选框" />
              <Checkbox state="indeterminate" disabled ariaLabel="已禁用的半选复选框" />
            </div>
          </Card>

          {/* RadioButton */}
          <SmallTitle text="单选按钮" style={{ paddingLeft: 16 }} />
          <Card insidePadding="14px 16px" style={{ marginBottom: 12 }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              {[0, 1, 2].map((idx) => (
                <RadioButton
                  key={idx}
                  selected={radioVal === idx}
                  onClick={() => setRadioVal(idx)}
                  ariaLabel={`单选按钮 ${idx + 1}`}
                />
              ))}
              <RadioButton selected={false} disabled ariaLabel="已禁用的未选中单选按钮" />
              <RadioButton selected={true} disabled ariaLabel="已禁用的已选中单选按钮" />
            </div>
          </Card>

          {/* Button */}
          <SmallTitle text="按钮" style={{ paddingLeft: 16 }} />
          <div style={{ display: 'flex', gap: 12, marginBottom: 10 }}>
            <Button style={{ flex: 1 }} onClick={() => setCancelCount((c) => c + 1)}>
              {cancelCount > 0 ? `点击：${cancelCount}` : '取消'}
            </Button>
            <Button
              variant="primary"
              style={{ flex: 1 }}
              onClick={() => setSubmitCount((c) => c + 1)}
            >
              {submitCount > 0 ? `点击：${submitCount}` : '提交'}
            </Button>
          </div>
          <div style={{ display: 'flex', gap: 12, marginBottom: 12 }}>
            <Button style={{ flex: 1 }} disabled>
              已禁用
            </Button>
            <Button variant="primary" style={{ flex: 1 }} disabled>
              已禁用
            </Button>
          </div>

          {/* TabRow */}
          <SmallTitle text="标签行" style={{ paddingLeft: 16 }} />
          <Card insidePadding={12} style={{ marginBottom: 12 }}>
            <TabRow
              tabs={['标签 1', '标签 2', '标签 3']}
              selectedTabIndex={tab1}
              onTabSelected={setTab1}
            />
            <div
              style={{
                marginTop: 10,
                padding: 14,
                borderRadius: 12,
                background: 'var(--miuix-surface)',
                fontSize: 14,
                color: 'var(--miuix-on-surface-variant-summary)',
              }}
            >
              标签 {tab1 + 1} 的内容
            </div>
            <div style={{ marginTop: 12 }}>
              <TabRowWithContour
                tabs={['概览', '规格', '评价']}
                selectedTabIndex={tab2}
                onTabSelected={setTab2}
              />
            </div>
          </Card>

          {/* BreadcrumbBar */}
          <SmallTitle text="面包屑导航" style={{ paddingLeft: 16 }} />
          <Card insidePadding="8px 12px" style={{ marginBottom: 12 }}>
            <BreadcrumbBar
              items={crumbs}
              onItemClick={(idx) => {
                if (idx < crumbs.length - 1) {
                  setCrumbs(crumbs.slice(0, idx + 1));
                } else {
                  setCrumbs(['根目录', 'Miuix', '组件', '首页']);
                }
              }}
            />
          </Card>

          {/* Slider */}
          <SmallTitle text="滑块" style={{ paddingLeft: 16 }} />
          <Card insidePadding={16} style={{ marginBottom: 12, display: 'flex', flexDirection: 'column', gap: 14 }}>
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6, fontSize: 13 }}>
                <span>连续</span>
                <span style={{ color: 'var(--miuix-on-surface-variant-summary)' }}>
                  {Math.round(sliderVal * 100)}%
                </span>
              </div>
              <Slider value={sliderVal} onValueChange={setSliderVal} min={0} max={1} />
            </div>
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6, fontSize: 13 }}>
                <span>带关键点的分段</span>
                <span style={{ color: 'var(--miuix-on-surface-variant-summary)' }}>
                  {steppedSlider} / 5
                </span>
              </div>
              <Slider
                value={steppedSlider}
                onValueChange={setSteppedSlider}
                min={0}
                max={5}
                step={1}
                showKeyPoints
              />
            </div>
            <Slider value={0.6} disabled ariaLabel="已禁用的滑块" />
          </Card>

          {/* TextField */}
          <SmallTitle text="文本输入" style={{ paddingLeft: 16 }} />
          <Card insidePadding={16} style={{ marginBottom: 12, display: 'flex', flexDirection: 'column', gap: 12 }}>
            <TextField
              label="用户名"
              value={text1}
              onValueChange={setText1}
              placeholder="输入你的名字"
              clearable
            />
            <TextField
              label="密码"
              type="password"
              value={text2}
              onValueChange={setText2}
              leadingIcon={<LockIcon size={18} />}
              clearable
              helperText="圆角 HyperOS 文本框，带聚焦描边"
            />
          </Card>

          {/* ProgressIndicator, Badge & NumberPicker */}
          <SmallTitle text="进度、徽标与数字选择器" style={{ paddingLeft: 16 }} />
          <Card insidePadding={16} style={{ marginBottom: 12, display: 'flex', flexDirection: 'column', gap: 16 }}>
            <LinearProgressIndicator progress={sliderVal} />
            <LinearProgressIndicator />
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                <CircularProgressIndicator progress={sliderVal} size={30} />
                <InfiniteProgressIndicator size={30} />
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                <Badge dot>
                  <BellIcon size={22} />
                </Badge>
                <Badge content={9}>
                  <HeartIcon size={22} />
                </Badge>
                <Badge content="99+">
                  <StarIcon size={22} />
                </Badge>
              </div>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <Text styleName="body2" color="var(--miuix-on-surface-variant-summary)">
                数字选择器
              </Text>
              <NumberPicker value={numVal} onValueChange={setNumVal} min={0} max={99} unit="px" />
            </div>
          </Card>

          {/* miuix-preference */}
          <SmallTitle text="Miuix 偏好项" style={{ paddingLeft: 16 }} />
          <Card style={{ marginBottom: 12 }}>
            <SwitchPreference
              title="开关偏好项"
              summary="点击整行即可切换"
              startAction={<WifiIcon size={20} color={colorScheme.primary} />}
              checked={prefSwitch}
              onCheckedChange={setPrefSwitch}
            />
            <HorizontalDivider style={{ margin: '0 16px', width: 'auto' }} />
            <CheckboxPreference
              title="复选偏好项"
              summary="支持前置或后置放置"
              checked={prefCheck}
              onCheckedChange={setPrefCheck}
            />
            <HorizontalDivider style={{ margin: '0 16px', width: 'auto' }} />
            <RadioButtonPreference
              title="单选偏好项"
              summary="偏好组中的选中项"
              selected={radioVal === 0}
              onClick={() => setRadioVal(0)}
              radioLocation="end"
            />
            <HorizontalDivider style={{ margin: '0 16px', width: 'auto' }} />
            <DropdownPreference
              title="下拉偏好项"
              summary="锚定到行内的 Miuix 弹出菜单"
              items={['跟随系统', '始终浅色', '始终深色']}
              selectedIndex={dropdownIdx}
              onSelectedIndexChange={setDropdownIdx}
            />
            <HorizontalDivider style={{ margin: '0 16px', width: 'auto' }} />
            <SpinnerPreference
              title="选项选择器"
              summary="支持多行说明的选项选择器"
              items={[
                { title: '均衡', summary: '兼顾续航与性能' },
                { title: '性能', summary: '最高帧率与速度' },
                { title: '省电', summary: '延长电池续航' },
              ]}
              selectedIndex={spinnerIdx}
              onSelectedIndexChange={setSpinnerIdx}
            />
            <HorizontalDivider style={{ margin: '0 16px', width: 'auto' }} />
            <SliderPreference
              title="滑块偏好项"
              summary="内嵌 HyperOS 滑块"
              value={prefSlider}
              onValueChange={setPrefSlider}
              min={0}
              max={100}
              valueFormatter={(v) => `${v}%`}
            />
          </Card>

          {/* Overlays & Glass */}
          <SmallTitle text="浮层与玻璃" style={{ paddingLeft: 16 }} />
          <Card style={{ marginBottom: 12 }}>
            <ArrowPreference
              title="浮层对话框（SuperDialog）"
              summary="带操作的 HyperOS 模态对话框"
              onClick={() => setDialogOpen(true)}
            />
            <HorizontalDivider style={{ margin: '0 16px', width: 'auto' }} />
            <ArrowPreference
              title="浮层底部面板（SuperBottomSheet）"
              summary="带拖动把手的圆角底部面板"
              onClick={() => setSheetOpen(true)}
            />
            <HorizontalDivider style={{ margin: '0 16px', width: 'auto' }} />
            <ArrowPreference
              title="底部提示条"
              summary="在底部显示浮动通知"
              onClick={() =>
                showSnackbar('来自 MiuixDesign 的问候！', {
                  actionLabel: '关闭',
                })
              }
            />
          </Card>

          {/* Live ColorPicker */}
          <SmallTitle text="取色器（实时莫奈取色）" style={{ paddingLeft: 16 }} />
          <Card insidePadding={16} style={{ marginBottom: 16 }}>
            <ColorPicker color={seedColor} onColorChange={setSeedColor} />
          </Card>

          {/* Glass showcase */}
          <SmallTitle text="Miuix 玻璃表面" style={{ paddingLeft: 16 }} />
          <div
            style={{
              position: 'relative',
              borderRadius: 20,
              padding: 18,
              marginBottom: 16,
              background: `linear-gradient(135deg, ${colorScheme.primary}, #8B5CF6 60%, #EC4899)`,
              overflow: 'hidden',
            }}
          >
            <div
              className="miuix-glass"
              style={{
                borderRadius: 16,
                padding: 16,
                display: 'flex',
                alignItems: 'center',
                gap: 12,
              }}
            >
              <SparklesIcon size={24} color={colorScheme.primary} />
              <div>
                <div style={{ fontWeight: 600, fontSize: 15 }}>HyperOS 玻璃表面</div>
                <div style={{ fontSize: 12, color: 'var(--miuix-on-surface-variant-summary)' }}>
                  半透明背景模糊与发光边缘
                </div>
              </div>
            </div>
          </div>
        </div>
      </PullToRefresh>

      {/* OverlayDialog */}
      <OverlayDialog
        open={dialogOpen}
        onDismiss={() => setDialogOpen(false)}
        title="Miuix 对话框"
        summary="这是根据 compose-miuix-ui/miuix 重现的 HyperOS 风格 OverlayDialog。"
        actions={
          <>
            <Button style={{ flex: 1 }} onClick={() => setDialogOpen(false)}>
              取消
            </Button>
            <Button
              variant="primary"
              style={{ flex: 1 }}
              onClick={() => {
                setDialogOpen(false);
                showSnackbar('对话框已确认');
              }}
            >
              确认
            </Button>
          </>
        }
      />

      {/* OverlayBottomSheet */}
      <OverlayBottomSheet
        open={sheetOpen}
        onDismiss={() => setSheetOpen(false)}
        title="底部面板"
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <Text styleName="body2" color="var(--miuix-on-surface-variant-summary)">
            OverlayBottomSheet 可以自然地适配 Miuix 的浅色、深色与莫奈配色。
          </Text>
          <Card color="var(--miuix-surface)" insidePadding={12}>
            <SwitchPreference
              title="启用玻璃模糊"
              checked={prefSwitch}
              onCheckedChange={setPrefSwitch}
            />
          </Card>
          <Button variant="primary" fullWidth onClick={() => setSheetOpen(false)}>
            完成
          </Button>
        </div>
      </OverlayBottomSheet>
    </>
  );
};
