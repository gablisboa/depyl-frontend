import { definePreset } from '@primevue/themes'
import Aura from '@primevue/themes/aura'

export default definePreset(Aura, {
  // Global Values
  primitive: {
    borderRadius: {
      none: '0',
      xs: '4px',
      sm: '6px',
      md: '8px',
      lg: '12px',
      xl: '16px',
    },
    brand: {
      100: '#FEE5F6',
      200: '#FFCBF0',
      300: '#FFA1E1',
      400: '#FF67CB',
      500: '#FA3AB2', // base value
      600: '#EA1891',
      700: '#DF0B7F',
      800: '#A80C60',
      900: '#8C0F51',
      1000: '#56012E',
    },
    neutral: {
      50: '#F5F5F5',
      100: '#EDEDED',
      200: '#e5e5e5',
      300: '#d4d4d4',
      400: '#a3a3a3',
      500: '#737373',
      600: '#525252',
      700: '#404040',
      800: '#262626',
      900: '#171717',
      950: '#0a0a0a',
    },
    slate: {
      50: '#f8fafc',
      100: '#f1f5f9',
      200: '#e2e8f0',
      300: '#cbd5e1',
      400: '#94a3b8',
      500: '#64748b',
      600: '#475569',
      700: '#334155',
      800: '#1e293b',
      900: '#0f172a',
      950: '#020617',
    },
    green: {
      50: '#F0FDF4',
      100: '#DCFCE7',
      200: '#BBF7D0',
      300: '#86EFAC',
      400: '#4ADE80',
      500: '#22C55E',
      600: '#16A34A',
      700: '#15803D',
      800: '#166534',
      900: '#14532D',
      950: '#052E16',
    },
    red: {
      50: '#FEF2F2',
      100: '#FEE2E2',
      200: '#FECACA',
      300: '#FCA5A5',
      400: '#F87171',
      500: '#EF4444',
      600: '#DC2626',
      700: '#B91C1C',
      800: '#991B1B',
      900: '#7F1D1D',
      950: '#450A0A',
    },
    yellow: {
      50: '#FFFBEB',
      100: '#FEF3C7',
      200: '#FDE68A',
      300: '#FCD34D',
      400: '#FBBF24',
      500: '#F59E0B',
      600: '#D97706',
      700: '#B45309',
      800: '#92400E',
      900: '#78350F',
    },
  },

  // Semantic Values
  semantic: {
    transitionDuration: '0.1s',
    primary: {
      50: '{brand.50}',
      100: '{brand.100}',
      200: '{brand.200}',
      300: '{brand.300}',
      400: '{brand.400}',
      500: '{brand.500}',
      600: '{brand.600}',
      700: '{brand.700}',
      800: '{brand.800}',
      900: '{brand.900}',
      950: '{brand.950}',
    },
    formField: {
      paddingX: '12px',
      paddingY: '12px',
      sm: {
        fontSize: '16px',
        paddingX: '12px',
        paddingY: '6px',
      },
      lg: {
        fontSize: '1.125rem',
        paddingX: '0.875rem',
        paddingY: '0.625rem',
      },
      borderRadius: '{border.radius.lg}',
      focusRing: {
        width: '2px',
        style: 'solid',
        color: '{primary.100}',
        offset: '1  px',
        shadow: 'none',
      },
      transitionDuration: '{transition.duration}',
    },
    navigation: {
      item: {
        focusBackground: '{surface.100}',
        activeBackground: '{surface.100}',
        color: '{text.color}',
        focusColor: '{text.hover.color}',
        activeColor: '{text.hover.color}',
        icon: {
          color: '{surface.400}',
          focusColor: '{surface.500}',
          activeColor: '{surface.500}',
        },
      },
      submenuLabel: {
        background: 'transparent',
        color: '{text.muted.color}',
      },
      submenuIcon: {
        color: '{surface.400}',
        focusColor: '{surface.500}',
        activeColor: '{surface.500}',
      },
    },
    colorScheme: {
      light: {
        contentBorderColor: '{surface.200}',
        borderSurface: '{surface.200}',
        surface: {
          0: '#fff',
          50: '{slate.50}',
          100: '{slate.100}',
          200: '{slate.200}',
          300: '{slate.300}',
          400: '{slate.400}',
          500: '{slate.500}',
          600: '{slate.600}',
          700: '{slate.700}',
          800: '{slate.800}',
          900: '{slate.900}',
          950: '{slate.950}',
        },
        primary: {
          color: '{primary.500}',
          contrastColor: '{surface.0}',
        },
        text: {
          color: '{surface.950}',
          hoverColor: '{surface.700}',
          mutedColor: '{surface.500}',
          hoverMutedColor: '{surface.600}',
        },

        formField: {
          background: '{surface.50}',
          disabledBackground: '{surface.200}',
          filledBackground: '{surface.100}',
          filledHoverBackground: '{surface.200}',
          filledFocusBackground: '{surface.50}',
          borderColor: '{border.surface}',
          hoverBorderColor: '{primary.500}',
          focusBorderColor: '{primary.500}',
          invalidBorderColor: '{red.500}',
          color: '{text.color}',
          disabledColor: '{surface.500}',
          placeholderColor: '{text.muted.color}',
          invalidPlaceholderColor: '{red.600}',
          floatLabelColor: '{surface.500}',
          floatLabelFocusColor: '{primary.600}',
          floatLabelActiveColor: '{surface.500}',
          floatLabelInvalidColor: '{form.field.invalid.placeholder.color}',
          iconColor: '{text.color}',
        },
      },
    },
  },

  // Components
  components: {
    breadcrumb: {
      colorScheme: {
        light: {
          root: {
            background: 'transparent',
            itemColor: '{text.muted.color}',
            itemGap: '0px',
            itemHoverColor: '{text.color}',
            padding: '',
          },
        },
      },
    },
    card: {
      colorScheme: {
        light: {
          root: {},
          subtitle: {},
        },
      },
    },
    popover: {
      colorScheme: {
        borderRadius: '{border.radius.lg}',
        light: {
          root: {},
          background: '{surface.0}',
        },
      },
    },
    avatar: {
      colorScheme: {
        borderRadius: '{border.radius.md}',
        light: {
          root: {},
        },
      },
    },
    button: {
      colorScheme: {
        iconOnlyWidth: '44px',
        padding: {
          x: '12px',
          y: '8px',
        },
        lg: {
          padding: {
            x: '12px',
            y: '12px',
          },
        },
        borderRadius: '{border.radius.lg}',
        light: {
          root: {
            secondary: {
              background: '{surface.0}',
              color: '{text.color}',
              hoverBackground: '{surface.100}',
              hoverColor: '{text.color}',
              activeBackground: '{surface.50}',
              activeBorderColor: '{border.surface}',
              borderColor: '{border.surface}',
              hoverBorderColor: '{border.surface}',
              activeColor: '{text.color}',
            },
            success: {
              background: '{green.500}',
              color: '{green.950}',
              border: {
                color: '{green.500}',
              },
              hoverBackground: '{green.400}',
              hoverColor: '{green.950}',
              activeBackground: '{green.500}',
              activeColor: '{slate.950}',
            },
            error: {
              background: '{red.500}',
              color: '{slate.950}',
              border: { color: '{red.500}' },
              hoverBackground: '{red.400}',
              hoverColor: '{slate.950}',
              activeBackground: '{red.500}',
              activeColor: '{slate.950}',
            },
          },
        },
      },
    },
    message: {
      colorScheme: {
        borderRadius: '{border.radius.md}',
        text: {
          font: {
            size: '16px',
            weight: '400',
          },
        },
        light: {
          success: {
            background: '{green.200}',
            color: '{green.950}',
            border: {
              color: '{green.400}',
            },
          },
          error: {
            background: '{red.500}',
            color: '{surface.0}',
            border: {
              color: '{red.500}',
            },
          },
        },
      },
    },

    tag: {
      colorScheme: {
        padding: '4px 8px',
        light: {
          primary: {
            background: '{primary.50}',
            color: '{primary.950}',
          },
          success: {
            background: '{green.200}',
            color: '{green.950}',
          },
          info: {
            background: '{surface.200}',
            color: '{text.color}',
          },
          warn: {
            background: '{yellow.100}',
            color: '{text.color}',
          },
        },
      },
    },

    datatable: {
      colorScheme: {
        light: {
          root: {
            header: {
              background: '{surface.0}',
              cell: {
                background: '{surface.100}',
              },
            },
            row: {
              background: '{surface.0}',
            },
          },
        },
      },
    },
    treetable: {
      colorScheme: {
        node: {
          toggle: {
            buttonBorderRadius: '{border.radius.md}',
          },
        },
        light: {
          root: {},
          header: {
            background: '{surface.0}',
            cell: {
              background: '{surface.100}',
            },
          },
          row: {
            background: '{surface.0}',
          },
        },
      },
    },
    menu: {
      colorScheme: {
        borderRadius: '{border.radius.lg}',
        item: {
          padding: '8px',
        },
        light: {
          root: {
            focusBackground: '{primary.500}',
            focusColor: '{primary.contrast.color}',
            icon: {
              color: '{text.color}',
              focusColor: '{primary.contrast.color}',
            },
          },
        },
      },
    },
    tabs: {
      colorScheme: {
        light: {
          root: {
            tablist: {
              borderWidth: '0px',
            },
            tab: {
              background: 'none',
              borderWidth: 'none',
              activeBackground: '{surface.100}',
              hoverBackground: '{surface.200}',
              activeColor: '{primary.950}',
              margin: '1px',
            },
            tabpanel: {
              background: 'none',
            },
            activeBar: {
              bottom: 'none',
              height: 'none',
            },
          },
        },
      },
    },
    paginator: {
      colorScheme: {
        gap: '12px',
        light: {
          root: {
            background: '{surface.0}',
            nav: {
              button: {
                border: {
                  radius: '{border.radius.lg}',
                },
              },
            },
          },
        },
      },
    },
    tooltip: {
      colorScheme: {
        light: {
          root: {},
        },
      },
    },
    stepper: {
      colorScheme: {
        steppanel: {
          padding: 'none',
          background: 'none',
        },
        light: {
          root: {},
          step: {
            number: {
              borderRadius: '{border.radius.lg}',
              active: {
                background: '{primary.color}',
                color: '{primary.contrast.color}',
              },
            },
          },
        },
      },
    },
  },
})
