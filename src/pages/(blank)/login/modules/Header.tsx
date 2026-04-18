import FlipText from '@/components/FilpText';
import AppLogo from '@/components/AppLogo';
import { LangSwitch } from '@/features/lang';
import { ThemeSchemaSwitch } from '@/features/theme';

const Header = memo(() => {
  const { t } = useTranslation();
  const navigate = useNavigate();

  const handleBackToWelcome = () => {
    navigate('/');
  };

  return (
    <header className="flex-y-center justify-between">
      <AButton
        type="text"
        onClick={handleBackToWelcome}
        className="text-gray-600 dark:text-gray-300"
      >
        ← 返回首页
      </AButton>

      <div className="flex-y-center gap-2">
        <AppLogo className="h-64px w-64px text-primary lt-sm:h-48px lt-sm:w-48px" />

        <FlipText
          className="text-28px text-primary font-500 lt-sm:text-22px"
          word={t('system.title')}
        />
      </div>

      <div className="i-flex-col">
        <ThemeSchemaSwitch
          className="text-20px lt-sm:text-18px"
          showTooltip={false}
        />
        <LangSwitch showTooltip={false} />
      </div>
    </header>
  );
});

export default Header;
