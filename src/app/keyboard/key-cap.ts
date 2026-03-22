import {computed, Signal, signal, WritableSignal} from '@angular/core';

export interface KeySet {
  R1: KeyCap[];
  R2: KeyCap[];
  R3: KeyCap[];
  R4: KeyCap[];
  R5: KeyCap[];
}

export type GroupType = 'general' | 'group1' | 'group2' | 'group3' | 'group4' | 'group5' | 'group6';
export type StateType = '' | 'active';

export class KeyCap {
  private _displayNameSignal: WritableSignal<string>;
  private _stateSignal: WritableSignal<StateType>;

  public readonly id: string;
  public readonly unitWidth: number;
  public readonly group: GroupType;
  public readonly displayName: Signal<string>;
  public readonly state: Signal<StateType>;
  public readonly classes: Signal<string>;

  constructor(
    id: string,
    displayName: string,
    unitWidth: number,
    group: GroupType,
    state: StateType = '',
  ) {
    this.id = id;
    this.unitWidth = unitWidth;
    this.group = group;
    this._displayNameSignal = signal(displayName);
    this.displayName = this._displayNameSignal.asReadonly();
    this._stateSignal = signal(state);
    this.state = this._stateSignal.asReadonly();
    this.classes = computed(() => `${this.group}${this.state() ? ' ' + this.state() : ''}`);
  }

  public setDisplayName(value: string): void {
    this._displayNameSignal.set(value);
  }
}

export const BaseKeySet: KeySet = {
  R1: [
    new KeyCap('KC_BACKTICK', '`', 1, 'group1'),
    new KeyCap('KC_1', '1', 1, 'group1'),
    // new KeyCap('KC_2', '2', 1, 'group1', 'active'),
    new KeyCap('KC_2', '2', 1, 'group1'),
    new KeyCap('KC_3', '3', 1, 'group2'),
    new KeyCap('KC_4', '4', 1, 'group3'),
    new KeyCap('KC_5', '5', 1, 'group4'),
    new KeyCap('KC_6', '6', 1, 'group4'),
    new KeyCap('KC_7', '7', 1, 'group5'),
    new KeyCap('KC_8', '8', 1, 'group5'),
    new KeyCap('KC_9', '9', 1, 'group1'),
    new KeyCap('KC_0', '0', 1, 'group2'),
    new KeyCap('KC_MINUS', '-', 1, 'group3'),
    new KeyCap('KC_EQUAL', '=', 1, 'group3'),
    new KeyCap('KC_BACKSPACE', 'backspace', 2, 'general'),
  ],
  R2: [
    new KeyCap('KC_TAB', 'tab', 1.5, 'general'),
    new KeyCap('KC_Q', 'q', 1, 'group1'),
    new KeyCap('KC_W', 'w', 1, 'group2'),
    new KeyCap('KC_E', 'e', 1, 'group3'),
    new KeyCap('KC_R', 'r', 1, 'group4'),
    new KeyCap('KC_T', 't', 1, 'group4'),
    new KeyCap('KC_Y', 'y', 1, 'group5'),
    new KeyCap('KC_U', 'u', 1, 'group5'),
    new KeyCap('KC_I', 'i', 1, 'group1'),
    new KeyCap('KC_O', 'o', 1, 'group2'),
    new KeyCap('KC_P', 'p', 1, 'group3'),
    new KeyCap('KC_BRACKET_LEFT', '[', 1, 'group3'),
    new KeyCap('KC_BRACKET_RIGHT', ']', 1, 'group3'),
    new KeyCap('KC_BACKSLASH', '\\', 1.5, 'group3'),
  ],
  R3: [
    new KeyCap('KC_CAPSLOCK', 'caps lock', 1.75, 'general'),
    new KeyCap('KC_A', 'a', 1, 'group1'),
    new KeyCap('KC_S', 's', 1, 'group2'),
    new KeyCap('KC_D', 'd', 1, 'group3'),
    new KeyCap('KC_F', 'f', 1, 'group4'),
    new KeyCap('KC_G', 'g', 1, 'group4'),
    new KeyCap('KC_H', 'h', 1, 'group5'),
    new KeyCap('KC_J', 'j', 1, 'group5'),
    new KeyCap('KC_K', 'k', 1, 'group1'),
    new KeyCap('KC_L', 'l', 1, 'group2'),
    new KeyCap('KC_SEMICOLON', ';', 1, 'group3'),
    new KeyCap('KC_QUOTE', "'", 1, 'group3'),
    new KeyCap('KC_ENTER', 'enter', 2.33, 'general'),
  ],
  R4: [
    new KeyCap('KC_LSHIFT', 'shift', 2.35, 'general'),
    new KeyCap('KC_Z', 'z', 1, 'group1'),
    new KeyCap('KC_X', 'x', 1, 'group2'),
    new KeyCap('KC_C', 'c', 1, 'group3'),
    new KeyCap('KC_V', 'v', 1, 'group4'),
    new KeyCap('KC_B', 'b', 1, 'group4'),
    new KeyCap('KC_N', 'n', 1, 'group5'),
    new KeyCap('KC_M', 'm', 1, 'group5'),
    new KeyCap('KC_COMMA', ',', 1, 'group1'),
    new KeyCap('KC_PERIOD', '.', 1, 'group2'),
    new KeyCap('KC_SLASH', '/', 1, 'group3'),
    new KeyCap('KC_RSHIFT', 'shift', 2.81, 'general'),
  ],
  R5: [
    new KeyCap('KC_LCTRL', 'ctrl', 1.25, 'general'),
    new KeyCap('KC_LWIN', 'win', 1.25, 'general'),
    new KeyCap('KC_LALT', 'alt', 1.25, 'general'),
    new KeyCap('KC_SPACE', 'space', 6.68, 'group6'),
    new KeyCap('KC_RALT', 'alt', 1.25, 'general'),
    new KeyCap('KC_RWIN', 'win', 1.25, 'general'),
    new KeyCap('KC_MENU', 'menu', 1.25, 'general'),
    new KeyCap('KC_RCTRL', 'ctrl', 1.25, 'general'),
  ],
};
