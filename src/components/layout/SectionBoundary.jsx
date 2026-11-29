import { Component } from 'react';

export default class SectionBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, message: '' };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, message: error?.message || 'Render error' };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="border-t border-[#242830] bg-[#0B0C0E] px-6 py-12 max-w-7xl mx-auto">
          <div className="p-4 border border-[#EF4444]/40 bg-[#121417] font-mono text-xs text-[#FCA5A5]">
            Section failed to render ({this.props.name || 'section'}): {this.state.message}
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}
